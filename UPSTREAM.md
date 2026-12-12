# 无限次元二开记录与上游同步指南

[返回首页](README.md) · [从二开起点查看本仓库差异](https://github.com/onelxw/wuxian-canvas/compare/63f6c597911a18954ea7ae26aa0b56dea27fbfce...main) · [从二开起点查看上游更新](https://github.com/basketikun/infinite-canvas/compare/63f6c597911a18954ea7ae26aa0b56dea27fbfce...main)

## 上游基线

| 项目 | 记录 |
| --- | --- |
| 二开仓库 | [onelxw/wuxian-canvas](https://github.com/onelxw/wuxian-canvas) 的 `main`，独立公开仓库 |
| 上游项目 | [basketikun/infinite-canvas](https://github.com/basketikun/infinite-canvas) 的 `main` |
| 二开起点最近的上游标签 | [`v1.0.0`](https://github.com/basketikun/infinite-canvas/tree/v1.0.0)，对应提交 [`d916904`](https://github.com/basketikun/infinite-canvas/commit/d916904c13664d4492c85a2c28f3b4f137187d16) |
| 二开起点 | [`63f6c597911a18954ea7ae26aa0b56dea27fbfce`](https://github.com/basketikun/infinite-canvas/commit/63f6c597911a18954ea7ae26aa0b56dea27fbfce) |
| 起点的 Git 版本描述 | `v1.0.0-4-g63f6c59`，可查看[标签到起点的 4 个提交](https://github.com/basketikun/infinite-canvas/compare/v1.0.0...63f6c597911a18954ea7ae26aa0b56dea27fbfce) |
| 原作者与许可 | basketikun · [MIT License](LICENSE) |

比较二开改动时以 `63f6c59` 为准。直接从 `v1.0.0` 比较会把上游自己的 4 个提交也算进来。后续同步保留这个起点，在文末追加实际合入的上游提交。

## 二开改动

| 提交 | 用户可见的变化 | 合并上游时重点检查 |
| --- | --- | --- |
| [`799f4b9`](https://github.com/onelxw/wuxian-canvas/commit/799f4b9889eaa10fa0a02aa631b112e474c316c0) | 仅使用[无限次元](https://api.aiacg.de)，移除渠道增删、列表和赞助商卡片。保留 Key 分组、手动添加、拉取模型和调用方式选择。 | [共享渠道定义](packages/shared/src/channels.ts)、[配置读写](packages/workbench/src/stores/use-config-store.ts)、[配置导入](packages/workbench/src/services/config-file.ts)、[本地服务](packages/server/src/models/channels.ts)、[设置界面](packages/workbench/src/components/layout/config-channels.tsx) |
| [`33a93c5`](https://github.com/onelxw/wuxian-canvas/commit/33a93c5a78acf91140fca2e7201cf789cf74fe83) | 移除首页素材推荐和滚动加载，保留侧栏素材页与创作框提示词库。 | [首页](packages/workbench/src/pages/home/index.tsx) |
| [`ff7ee66`](https://github.com/onelxw/wuxian-canvas/commit/ff7ee66bbb6e75415eb4be6edb99786e9281f1e4) | 移除顶部文档、版本、GitHub 入口及远程版本检查，保留插件兼容性判断所需的版本信息。 | [顶部操作](packages/workbench/src/components/layout/builtin-application-actions.tsx)、[Vite 配置](packages/workbench/vite.ts) |
| [`8203135`](https://github.com/onelxw/wuxian-canvas/commit/8203135af344fa68390058cf8f59c1f0351f0709) | 首次访问默认浅色，刷新时沿用用户选择。 | [主题状态](packages/workbench/src/stores/use-theme-store.ts)、[Web 入口](apps/web/index.html)、[本地版入口](apps/cli/ui/index.html) |
| [`b19e6b3`](https://github.com/onelxw/wuxian-canvas/commit/b19e6b325fc49462a26a8491097af99810caaa48) | 清空 7 个内置提示词来源，读取和导入配置时保留自定义来源。 | [来源定义](packages/workbench/src/services/api/prompt-source-presets.ts)、[来源存储](packages/workbench/src/stores/use-prompt-source-store.ts) |
| [`2c7b6f3`](https://github.com/onelxw/wuxian-canvas/commit/2c7b6f3ce11bb4c45eabe9f69f75f418b7a7e848) | 工作台左上角、浏览器标签页使用「无限次元」及两套主题图标。 | [布局](packages/workbench/src/layouts/user-layout.tsx)、[主题图标切换](packages/workbench/src/components/layout/app-providers.tsx)、[图标资源](packages/workbench/public/) |
| [`19b5156`](https://github.com/onelxw/wuxian-canvas/commit/19b5156a8728770864c048d1daff4112c3f0cc9f) | 在仓库根目录执行 `docker compose up -d --build`，默认从当前源码构建 Web 版，宿主机端口为 `3020`。 | 保留[默认 Compose 配置](docker-compose.yml)的本地构建和 `3020:3000` 映射，核对 [Dockerfile](Dockerfile) 和 [Nginx 监听端口](nginx.conf)。 |
| [`514e4b6`](https://github.com/onelxw/wuxian-canvas/commit/514e4b63898e1ea6c5ec327299b43724158ebecc) | 画布节点可上传参考图或从资产库选择图片，自动连到当前节点。 | [参考图入口](packages/workbench/src/components/canvas/canvas-node-reference-bar.tsx)、[素材导入](packages/workbench/src/lib/canvas/media-import.ts)、[节点生成](packages/workbench/src/pages/canvas/hooks/use-node-generation.ts) |
| [`030db4a`](https://github.com/onelxw/wuxian-canvas/commit/030db4a18999ab941ee96ac4171549466503252d) | 发布[无限次元插件源](https://raw.githubusercontent.com/onelxw/wuxian-canvas/plugins-dist-v1/index.json)，统一插件市场、安装和更新的下载源。 | 核对[默认地址](packages/shared/src/plugins.ts)、[浏览器安装器](packages/workbench/src/services/plugins/browser.ts)和[本地安装器](packages/server/src/plugins/manager.ts)。 |
| [`a79f611`](https://github.com/onelxw/wuxian-canvas/commit/a79f61182cd59f47451c32ec2a3ebcfc72201f5c) | 隐藏「下载源设置」，忽略已保存的源地址。插件市场、安装和更新固定使用无限次元插件源，仍可手动安装单个插件包。 | 检查[插件安装页](packages/workbench/src/components/layout/config-plugins.tsx)、[本地服务](packages/server/src/server/plugins.ts)和[命令行](apps/cli/src/plugins.ts)均未重新开放下载源修改入口。 |
| [`1bee8d3`](https://github.com/onelxw/wuxian-canvas/commit/1bee8d318c5a131ada89fb2c5bee40be5ea791c8) | 图片、视频和音频创作允许同一对话并发生成，每次发送后等待 2 秒即可再次提交。Agent 保持原有发送、停止和确认流程。 | 检查[创作页](packages/workbench/src/pages/create/index.tsx)按对话计时，[生成任务](packages/workbench/src/pages/create/use-create-generation.ts)按各自的记录 ID 写入结果。 |
| [`dfbb398`](https://github.com/onelxw/wuxian-canvas/commit/dfbb398078544e70ae7137a16b0878d956d5df13) | 同一结果包含内嵌原图和链接时优先保存原图，保留纯链接结果和多图顺序。 | 核对[生图结果解析](packages/model-runtime/src/script.ts)及[调用协议样例](packages/workbench/tests/call-scripts.test.ts)，不要统一改写各协议的请求参数。 |
| [`30dc3a5`](https://github.com/onelxw/wuxian-canvas/commit/30dc3a5af3e1f2c4a2a4cbdc60d61cf0b0122943) | 修复 Web 版 `gpt-image-4k` 的跨域原图保存、预览和下载。 | 同步核对[允许的图片路径](packages/workbench/src/services/network/image-proxy.ts)、[Vite](apps/web/vite.config.ts) 和 [Nginx](nginx.conf)。仅转发固定图片站的图片，保留证书校验、显式本地代理和 CLI 原有网络路径。 |

**渠道与协议分开维护。** 固定的是服务地址。模型列表仍支持 `/v1/models` 和 `/v1beta/models`。首批改动保留了文本、图片、视频、音频的 24 个内置调用方式以及自定义脚本能力。上游新增协议时，检查[调用脚本](packages/model-runtime/src/call-scripts/)、[模型编辑器](packages/workbench/src/components/layout/channel-editor-panel.tsx)和[协议选择器](packages/workbench/src/components/layout/model-call-select-modal.tsx)，避免把其他服务的密钥带到固定地址。

## 维护插件源

[首次发布](https://github.com/onelxw/wuxian-canvas/actions/runs/48937598704)包含调用统计、3D 导演台、多格式渲染器、3D 全景节点、主题和 WebDAV 同步。源码在 `main` 的 [plugins/](plugins/) 下，安装包和索引在独立的 [plugins-dist-v1 分支](https://github.com/onelxw/wuxian-canvas/tree/plugins-dist-v1)。

同步上游时留意宿主版本和 `PLUGIN_API_VERSION` 的变化。需要发布新插件包时，按[插件发布说明](apps/docs/content/docs/development/plugin-development.mdx#打包与发布)更新版本并手动运行工作流。每次发布都会重建分支历史，保留索引中的已发布版本。请勿把源码提交到该分支。

## 查看尚未合入的上游更新

在仓库根目录运行 `git remote -v`。本仓库用 `origin` 指向 `onelxw/wuxian-canvas`，用 `upstream` 指向原项目。在新电脑上克隆本仓库后，如果没有 `upstream`，执行一次以下命令。

```bash
git remote add upstream https://github.com/basketikun/infinite-canvas.git
```

以下命令只更新远端引用并查看差异，不改动工作区。这里比较的是 GitHub 上的两个主分支。

```bash
git fetch origin main
git fetch --no-tags upstream main
git merge-base origin/main upstream/main
git log --oneline origin/main..upstream/main
git diff --stat origin/main...upstream/main
```

`merge-base` 输出共同祖先。若 `git log` 没有输出，说明当前上游主分支的提交都已包含在本仓库主分支里。要单独查看本仓库从共同祖先起改了哪些文件，执行 `git diff --stat upstream/main...origin/main`。

## 在独立分支同步

有待合入的提交时，先用 `git status` 确认本地工作已保存，再从最新的 `origin/main` 建分支。示例中的 `sync/upstream-01` 每次换一个新名字。

```bash
git switch --no-track -c sync/upstream-01 origin/main
git merge --no-ff --no-commit upstream/main
git status
```

如有冲突，按上表逐项核对，解决后用 `git add` 标记已处理的文件。需要取消这次尚未提交的合并时，执行 `git merge --abort`。

1. 运行 `git rev-parse upstream/main`，把本次引入的完整提交号和冲突处理摘要记入下表，再执行 `git add UPSTREAM.md`。
2. 按[待测试清单](apps/docs/content/docs/progress/pending-test.mdx)检查渠道、模型协议、首页、主题、提示词来源、参考图、插件源、创作对话并发生成和原图保存下载。涉及调用脚本时，运行 `pnpm --dir packages/workbench exec node --import tsx --test tests/call-scripts.test.ts`。
3. 用 `git diff --cached --stat` 核对后，执行 `git commit` 和 `git push -u origin HEAD`。在 **onelxw/wuxian-canvas** 创建目标为 `main` 的 PR，说明变更、验证结果与风险，确认后使用 **Create a merge commit** 合并。这样下一次比较能识别已经合入的上游提交。

## 上游同步记录

| 已纳入的上游提交 | 本仓库处理 |
| --- | --- |
| [`63f6c59`](https://github.com/basketikun/infinite-canvas/commit/63f6c597911a18954ea7ae26aa0b56dea27fbfce) | 首次导入，保留上游历史，在此基础上完成首批 6 项改动。 |
