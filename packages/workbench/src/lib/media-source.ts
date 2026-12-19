import type { ReadonlyCanvasNode } from "@infinite-canvas/plugin-sdk";
import mime from "mime";

/** 浏览器拖放或导入的文件缺少 MIME 类型（空字符串或 application/octet-stream）时，按常见扩展名补全。 */
export function normalizeMediaFile(file: File): File {
    const type = file.type.trim().toLowerCase();
    if (type && type !== "application/octet-stream") return file;
    const inferred = mime.getType(file.name);
    if (!inferred || !/^(image|video|audio)\//.test(inferred)) return file;
    const mediaType = inferred === "image/pjpeg" ? "image/jpeg" : inferred === "video/x-m4v" ? "video/mp4" : inferred;
    return new File([file], file.name, { type: mediaType, lastModified: file.lastModified });
}

export function hasNodeMedia(node: ReadonlyCanvasNode) {
    return Boolean(node.metadata?.storageKey || node.metadata?.content);
}

/**
 * 本地模型结果使用同源素材地址，保存到画布时复用已有文件。
 */
export function storedAssetFromUrl(url: string) {
    const match = /^\/api\/assets\/(images|media)\/([^/?#]+)$/.exec(url);
    return match ? { collection: match[1] as "images" | "media", key: decodeURIComponent(match[2]) } : undefined;
}
