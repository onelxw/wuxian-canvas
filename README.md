<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="packages/workbench/public/infinite-logo-dark.png">
    <img src="packages/workbench/public/infinite-logo-light.png" width="88" alt="无限次元">
  </picture>
</p>

<h1 align="center">无限次元</h1>

无限次元是基于 [basketikun/infinite-canvas（无限画布）](https://github.com/basketikun/infinite-canvas) 二次开发的 AI 创作工作台，支持画布编排、对话助手、文本、图片、视频和音频生成。

**二开起点**为上游 `main` 的 [`63f6c59`](https://github.com/basketikun/infinite-canvas/commit/63f6c597911a18954ea7ae26aa0b56dea27fbfce)。当时的版本文件为 `v1.0.0`，包含该标签之后的 4 个提交。本仓库独立维护，保留上游提交历史。

[二开记录与上游同步指南](UPSTREAM.md) · [查看本仓库改动](https://github.com/onelxw/wuxian-canvas/compare/63f6c597911a18954ea7ae26aa0b56dea27fbfce...main) · [查看上游后续更新](https://github.com/basketikun/infinite-canvas/compare/63f6c597911a18954ea7ae26aa0b56dea27fbfce...main)

## 与上游的主要区别

- 模型渠道固定为[无限次元](https://api.aiacg.de)，保留多个 API Key 分组、模型管理、四类模型的调用协议和自定义脚本。
- 首页保留创作和画布入口，移除素材推荐流。提示词来源默认留空，可在设置中自行添加。
- 首次访问使用浅色主题。左上角和浏览器标签页使用无限次元名称及明暗图标，移除顶部文档、GitHub 和版本检查入口。
- 插件市场固定使用[无限次元插件源](https://raw.githubusercontent.com/onelxw/wuxian-canvas/plugins-dist-v1/index.json)安装和更新插件，也支持通过链接或上传 `.tgz` 手动安装。
- 图片、视频和音频可在同一创作对话中并发生成。发送 2 秒后即可提交下一条，Agent 模式保持原有流程。
- 生图优先保存内嵌原图。Web 开发环境和 Docker 部署内置指定图片站的代理，支持预览和下载 `gpt-image-4k` 的原图。

## 从本仓库启动

使用 Node.js 22 或更高版本及 pnpm，在终端运行以下命令。

```bash
git clone https://github.com/onelxw/wuxian-canvas.git
cd wuxian-canvas
pnpm install --frozen-lockfile
pnpm dev:web
```

打开终端显示的页面，默认地址为 [http://localhost:3000](http://localhost:3000)。在「设置 → 渠道」填写无限次元 API Key，拉取或手动添加模型，再选择用途和调用方式。

| 运行方式 | 从仓库根目录执行 | 数据保存位置 |
| --- | --- | --- |
| 纯 Web | `pnpm dev:web` | 当前浏览器 |
| CLI 本地工作台 | `pnpm dev --open` | 本机工作区 |
| 桌面版 | `pnpm dev:desktop` | 本机工作区 |

## Docker 部署

在仓库根目录运行 `docker compose up -d --build`，即可使用当前源码构建并启动 Web 版。默认访问地址为 [http://localhost:3020](http://localhost:3020)。后续先运行 `git pull --ff-only origin main`，再执行同一条部署命令。详见 [Docker 部署说明](apps/docs/content/docs/overview/docker.mdx)。

## 文档与致谢

[本地开发](apps/docs/content/docs/development/local-development.mdx) · [画布操作手册](apps/docs/content/docs/canvas/canvas-node-manual.mdx) · [调用脚本](apps/docs/content/docs/development/call-scripts.mdx) · [更新日志](CHANGELOG.md)

感谢原作者 [basketikun](https://github.com/basketikun) 和所有上游贡献者。原项目的介绍、作者信息及赞助鸣谢见[上游原版 README](https://github.com/basketikun/infinite-canvas/blob/63f6c597911a18954ea7ae26aa0b56dea27fbfce/README.md)。

Copyright (c) 2026 basketikun · [MIT License](LICENSE)
