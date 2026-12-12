import { generatedImageOrigin, generatedImagePath } from "@infinite-canvas/workbench/services/network/image-proxy";
import { workbenchViteConfig } from "../../packages/workbench/vite";

const config = workbenchViteConfig(new URL("./", import.meta.url));
config.server = {
    ...config.server,
    proxy: {
        "/local-images/": {
            target: generatedImageOrigin,
            changeOrigin: true,
            bypass(req) {
                if ((req.method !== "GET" && req.method !== "HEAD") || !generatedImagePath.test(req.url ?? "")) return false;
                req.headers = {};
            },
            configure(proxy) {
                proxy.on("proxyRes", (response) => {
                    response.headers = {
                        "content-type": response.headers["content-type"] ?? "application/octet-stream",
                        "content-security-policy": "default-src 'none'; sandbox",
                        "x-content-type-options": "nosniff",
                    };
                });
            },
        },
    },
};

export default config;
