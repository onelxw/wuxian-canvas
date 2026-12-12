// Web 只转发已知图片站的生成文件，与 nginx.conf 的 /local-images/ 保持一致。
export const generatedImageOrigin = "https://op3nocf.817778.xyz";
export const generatedImagePath = /^\/local-images\/\d{4}-\d{2}-\d{2}\/[\w-]+\.(?:png|jpe?g|webp|gif|avif)(?:\?[^#]*)?$/;
