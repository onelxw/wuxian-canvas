import { ModelExecutionError } from "@infinite-canvas/shared/model-http";
import { getPluginErrorMessage, PluginError } from "@infinite-canvas/shared/plugins";

const DEFAULT_OPTIONS = {
    maxDepth: 8,
    maxArrayLength: 30,
    maxObjectKeys: 50,
    maxStringLength: 4000,
};

const SENSITIVE_KEY_RE =
    /^(?:(?:proxy[-_])?authorization|x-(?:[a-z0-9-]+-)?(?:api[-_]?key|auth[-_]?token|access[-_]?token|security[-_]?token|session[-_]?token|token|secret|signature|credential)|(?:api|access|secret(?:[-_]?access)?|private)[-_]?key(?:[-_]?id)?|(?:access|refresh|id|auth|bearer|session|security)[-_]?token|token|client[-_]?secret|secret|password|passwd|pwd|set[-_]?cookie|cookie|credentials?|session[-_]?id|key)$/i;

const DATA_URL_RE = /data:([a-zA-Z0-9.+/-]*)(?:;[^;,\s]*)*;base64,([A-Za-z0-9+/=_-]+)/gi;

const AUTH_SCHEME_RE = /\b(Bearer|Basic)\s+[A-Za-z0-9._~+/=-]{6,}/gi;

const QUERY_SECRET_RE =
    /([?&])(api[-_]?key|key|access[-_]?token|refresh[-_]?token|token|secret|password|passwd|pwd|auth|sig|signature|x-amz-signature|x-amz-credential|x-amz-security-token|x-goog-api-key|x-api-key)=([^&#\s"'<>]+)/gi;

const INLINE_API_KEY_RE = /\b(sk-(?:proj-|ant-)?|AIza)[A-Za-z0-9_-]{16,}\b/g;

const HEADER_SECRET_LINE_RE =
    /(^|\n)(\s*(?:(?:proxy-)?authorization|set-cookie|cookie|x-(?:[a-z0-9-]+-)?(?:api[-_]?key|auth[-_]?token|access[-_]?token|security[-_]?token|session[-_]?token|token|secret|signature|credential))\s*:\s*)([^\r\n]+)/gi;

const BASE64_CHARS_RE = /^[A-Za-z0-9+/_-]+={0,2}$/;

const RAW_BASE64_MIN_LENGTH = 256;

function formatApproxSize(base64Length: number): string {
    const approxBytes = Math.floor((base64Length * 3) / 4);
    if (approxBytes < 1024) return `~${approxBytes}B`;
    if (approxBytes < 1024 * 1024) return `~${Math.max(1, Math.round(approxBytes / 1024))}KB`;
    return `~${(approxBytes / (1024 * 1024)).toFixed(1)}MB`;
}

function formatBase64Placeholder(length: number): string {
    return `[base64 omitted, ${formatApproxSize(length)}, ${length} chars]`;
}

function isLikelyBase64(value: string, minLength: number): string | null {
    const trimmed = value.trim();
    if (!trimmed || /^https?:\/\//i.test(trimmed)) return null;
    // Strip standard MIME base64 line breaks only if the string has no spaces/tabs.
    if (/[ \t]/.test(trimmed)) return null;
    const compact = trimmed.replace(/[\r\n]+/g, "");
    if (compact.length < minLength) return null;
    if (!BASE64_CHARS_RE.test(compact)) return null;
    // Avoid mistaking long URL paths, slugs, or repeated characters for base64.
    if (compact.startsWith("/")) return null;
    const hasUpper = /[A-Z]/.test(compact);
    const hasLower = /[a-z]/.test(compact);
    const hasDigit = /[0-9]/.test(compact);
    const hasBase64Punct = /[+/=]/.test(compact);
    const classes = Number(hasUpper) + Number(hasLower) + Number(hasDigit) + Number(hasBase64Punct);
    if (classes < 2) return null;
    return compact;
}

function omitBase64InString(value: string): string {
    if (!value) return value;
    const replacedDataUrls = value.replace(DATA_URL_RE, (_match, _mime, payload: string) => formatBase64Placeholder(payload.length));
    if (replacedDataUrls !== value) return replacedDataUrls;
    const compact = isLikelyBase64(value, RAW_BASE64_MIN_LENGTH);
    if (compact) return formatBase64Placeholder(compact.length);
    return value;
}

function redactSecretsInString(value: string): string {
    if (!value) return value;
    return value
        .replace(/(?:https?:\/\/|asset:|blob:|file:|data:|\/api\/assets\/)[^\s"'<>]+/gi, "[地址已省略]")
        .replace(AUTH_SCHEME_RE, "$1 ***")
        .replace(QUERY_SECRET_RE, "$1$2=***")
        .replace(INLINE_API_KEY_RE, (_match, prefix: string) => `${prefix}***`)
        .replace(HEADER_SECRET_LINE_RE, "$1$2***");
}

function truncateString(value: string, maxLength: number): string {
    if (value.length <= maxLength) return value;
    return `${value.slice(0, maxLength)}... [truncated, total ${value.length} chars]`;
}

/** 仅序列化节点诊断摘要，限制复制内容并过滤上游错误中回显的提示词与凭据。 */
export function formatErrorDebugReport(report: Record<string, unknown>, prompts: (string | undefined)[]) {
    const { maxDepth, maxArrayLength, maxObjectKeys, maxStringLength } = DEFAULT_OPTIONS;
    const sanitize = (value: unknown, key: string, depth: number): unknown => {
        if (SENSITIVE_KEY_RE.test(key) || /^(prompt|composerContent|messages|input|headers|body|url|storageKey|stack)$/i.test(key)) return "***";
        if (typeof value === "string") {
            let text = value;
            if (key === "message" || key === "displayedError") {
                for (const prompt of prompts) {
                    if (prompt) text = text.replaceAll(prompt, "[提示词已省略]");
                }
            }
            return truncateString(redactSecretsInString(omitBase64InString(text)), maxStringLength);
        }
        if (!value || typeof value !== "object") return value;
        if (depth >= maxDepth) return "[MaxDepthExceeded]";
        if (Array.isArray(value)) {
            const items = value.slice(0, maxArrayLength).map((item) => sanitize(item, "", depth + 1));
            if (value.length > maxArrayLength) items.push(`[... ${value.length - maxArrayLength} more items omitted]`);
            return items;
        }
        const entries = Object.entries(value).filter(([, item]) => item !== undefined);
        const result: Record<string, unknown> = {};
        for (const [name, item] of entries.slice(0, maxObjectKeys)) {
            result[name] = sanitize(item, name, depth + 1);
        }
        if (entries.length > maxObjectKeys) result.__omittedKeys__ = entries.length - maxObjectKeys;
        return result;
    };
    return JSON.stringify(sanitize(report, "", 0), null, 2);
}

/**
 * 面向用户的命令/节点错误文案：
 * - 直接返回 ModelExecutionError 的可读错误说明；
 * - 保留非 PLUGIN_OPERATION_FAILED 的明确 PluginError 业务文案；
 * - 对通用 PLUGIN_OPERATION_FAILED 沿 cause 链解包 ModelExecutionError 或明确 PluginError，
 *   不向用户泄露任意内部 Error 文案，兜底回退到 getPluginErrorMessage。
 */
export function getCommandErrorMessage(error: unknown): string {
    if (error instanceof ModelExecutionError && error.message) return error.message;
    if (error instanceof PluginError && error.code !== "PLUGIN_OPERATION_FAILED") {
        return getPluginErrorMessage(error);
    }
    let current: unknown = error instanceof Error ? (error as { cause?: unknown }).cause : undefined;
    const seen = new Set<unknown>([error]);
    for (let depth = 0; depth < 6 && current && typeof current === "object"; depth += 1) {
        if (seen.has(current)) break;
        seen.add(current);
        if (current instanceof ModelExecutionError && current.message) return current.message;
        if (current instanceof PluginError && current.code !== "PLUGIN_OPERATION_FAILED") {
            return getPluginErrorMessage(current);
        }
        current = (current as { cause?: unknown }).cause;
    }
    return getPluginErrorMessage(error);
}
