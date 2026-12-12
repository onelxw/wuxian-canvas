import { normalizeLocalProxyUrl, useConfigStore } from "@workbench/stores/use-config-store";
import { generatedImageOrigin, generatedImagePath } from "./image-proxy";
import type { NetworkAdapter } from "./runtime";

export function createBrowserNetwork(): NetworkAdapter {
    return {
        kind: "browser",
        imageProxyUrl(url) {
            if (!url.startsWith(generatedImageOrigin) || useConfigStore.getState().config.proxyEnabled) return;
            const path = url.slice(generatedImageOrigin.length);
            if (generatedImagePath.test(path)) return path;
        },
        url(url, mode) {
            const { proxyEnabled, proxyUrl } = useConfigStore.getState().config;
            if (!proxyEnabled || !/^https?:\/\//i.test(url)) return url;
            const base = normalizeLocalProxyUrl(proxyUrl);
            if (!base || url.startsWith(`${base}/`)) return url;
            return mode === "sync" ? `${base}/_sync/${encodeURIComponent(url)}` : `${base}/${url}`;
        },
    };
}
