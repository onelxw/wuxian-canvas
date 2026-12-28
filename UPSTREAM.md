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
| [`19b5156`](https://github.com/onelxw/wuxian-canvas/commit/19b5156a8728770864c048d1daff4112c3f0cc9f) | 在仓库根目录执行 `docker compose up -d --build`，默认从当前源码构建 Web 版。 | 保留[默认 Compose 配置](docker-compose.yml)的本地构建、容器名 `wuxian-canvas` 和端口映射 `3022:3000`，核对 [Dockerfile](Dockerfile) 和 [Nginx 监听端口](nginx.conf)。 |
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

先查[上游同步记录](#上游同步记录)中最近一次核对到的上游提交。选择性合入会在本仓库生成新的提交号，直接比较两个主分支会重复列出已处理的改动。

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

`merge-base` 输出共同祖先。要单独查看本仓库从共同祖先起改了哪些文件，执行 `git diff --stat upstream/main...origin/main`。

## 在独立分支同步

有待合入的提交时，先用 `git status` 确认本地工作已保存，再从最新的 `origin/main` 建分支。示例中的 `sync/upstream-01` 每次换一个新名字。选择性合入时只执行建分支命令，再按功能移植目标改动。整合上游全部历史时才执行下面的 `git merge`。

```bash
git switch --no-track -c sync/upstream-01 origin/main
git merge --no-ff --no-commit upstream/main
git status
```

如有冲突，按上表逐项核对，解决后用 `git add` 标记已处理的文件。需要取消这次尚未提交的合并时，执行 `git merge --abort`。

1. 运行 `git rev-parse upstream/main`，把本次引入的完整提交号和冲突处理摘要记入下表，再执行 `git add UPSTREAM.md`。
2. 按[待测试清单](apps/docs/content/docs/progress/pending-test.mdx)检查渠道、模型协议、首页、主题、提示词来源、参考图、插件源、创作对话并发生成和原图保存下载。涉及调用脚本时，运行 `pnpm --dir packages/workbench exec node --import tsx --test tests/call-scripts.test.ts`。
3. 用 `git diff --cached --stat` 核对后，执行 `git commit` 和 `git push -u origin HEAD`。在 **onelxw/wuxian-canvas** 创建目标为 `main` 的 PR，说明变更、验证结果与风险，确认后使用 **Create a merge commit** 合并。只有把上游提交保留在 Git 历史中，下次比较才能直接识别这些提交。

## 上游同步记录

首次导入保留了上游 [`63f6c59`](https://github.com/basketikun/infinite-canvas/commit/63f6c597911a18954ea7ae26aa0b56dea27fbfce) 及之前的历史，在此基础上完成首批 6 项二开改动。

### 上游 v1.1.0 部分合入及发版后更新

本轮核对了上游 [`63f6c59..d939450`](https://github.com/basketikun/infinite-canvas/compare/63f6c59...d939450)，从 [`v1.1.0`（`8f53e36`）](https://github.com/basketikun/infinite-canvas/commit/8f53e3604398534558bf799d9eeb67c7b6e80e0e) 范围内的 14 个提交和发版后的 2 个提交中选取改动。本仓库 [`31eb4a5..4975045` 共 26 个提交](https://github.com/onelxw/wuxian-canvas/compare/31eb4a5...4975045)，包含下表的 24 个实现提交和两次文档更新 `8317295`、`4975045`。本轮未升版，`VERSION` 仍为 `v1.0.0`。

- **保留的二开功能**包括无限次元固定渠道与 Key 分组、专用插件源、品牌和主题、精简首页、自定义提示词来源、参考图上传与资产库选择、间隔 2 秒并发发送、原图下载代理和 Docker 部署方式。
- **未合入的内容**包括赞助信息、渠道地址版本前缀处理（`2cc77b0`）、上游发版和 CLI 升版。缩略图生成保持关闭，无偏好开关。未恢复已移除的版本弹窗。
- **下次同步**先用 `git fetch --no-tags upstream main` 和 `git log --oneline d939450..upstream/main` 查看新增提交。复查更早的改动时按下表核对，验收场景见[待测试清单](apps/docs/content/docs/progress/pending-test.mdx)。

#### v1.1.0 范围内的功能与修复

| 上游提交 | 本仓库提交 | 合入内容与处理 |
| --- | --- | --- |
| [`6d66ac5`](https://github.com/basketikun/infinite-canvas/commit/6d66ac56677b3a98d94338490cd83bf3bb0d9053)、[`136f301`](https://github.com/basketikun/infinite-canvas/commit/136f3016c23799bcb5de717081edee28ef092953) | `917f078`、`2b87e51` | 同一路径的任务文件读写排队，修复 Windows 并发写入失败。补充本地任务变更通知、恢复与多图结果回填。 |
| [`69576e4`](https://github.com/basketikun/infinite-canvas/commit/69576e4e09085547226b417ac3e7df56b6ef3129)、[`fecfd26`](https://github.com/basketikun/infinite-canvas/commit/fecfd26eb8a783e5aaa43208a7979e70202a757c) | `437513a`、`ae5a4d8` | 转换 Seedance 工作区素材地址，修复局域网 HTTP 环境下的画布启动。 |
| [`784eb83`](https://github.com/basketikun/infinite-canvas/commit/784eb83a060ecef100be58ca63c97bf6406ea6d5)、[`37e86f6`](https://github.com/basketikun/infinite-canvas/commit/37e86f601353a8769caf57a3e149be2529d22b03) | `65e1f99`、`95c69fc` | 收起面板或切换节点后生成和重试仍跟随发起项目，保留参考图菜单及节点面板的实时更新。 |
| [`f4e2632`](https://github.com/basketikun/infinite-canvas/commit/f4e263234677c9c0fab14ef239b53f1640162406) | `1db4c20` | 隔离普通生成、重试与编辑的参考图，按扩展名补全缺失的媒体类型，覆盖二开的参考图上传和自动连线。 |
| [`e695541`](https://github.com/basketikun/infinite-canvas/commit/e6955416410de8c51936c1a0225c57ba2010b9e2)、[`dad3005`](https://github.com/basketikun/infinite-canvas/commit/dad3005bdb9bf95a5c316bc63db41dc61685247a)、[`4e7cc7b`](https://github.com/basketikun/infinite-canvas/commit/4e7cc7b6fa48e761f0fa93fbba5672964ed549e2) | `bfd2650`、`210b05e`、`dc6d429` | 复用画布索引，优化批量操作、引用查询和拖放归组。拖动时显示对齐参考线并吸附，按住 Alt 临时关闭。 |
| [`a8196f1`](https://github.com/basketikun/infinite-canvas/commit/a8196f1dec27ceb7068e740c91f13da591badcda) | `5808d54` | 支持逐项配置生成参数默认值，应用到创作页和新建节点。 |
| [`f250884`](https://github.com/basketikun/infinite-canvas/commit/f250884a2a925e8581a250f58a19a00bf6563ee1) | `22a1dba` | 新图直接显示原图，不生成或补建缩略图。已有预览继续读取，缺失时显示原图，保留内嵌原图优先和受限同源代理。 |
| [`e45ee61`](https://github.com/basketikun/infinite-canvas/commit/e45ee6196fffe97f0f577106d7ae825a2a4570b8)、[`ed3faf8`](https://github.com/basketikun/infinite-canvas/commit/ed3faf8ba8ea63830cccc5affd0713cfaa468a97) | `96e0e33`、`1b19d4d`、`6516cef`、`5b0cc28`、`87955aa`、`09cc31f` | 合入工作台交互动效、骨架屏、细滚动条及画布工具栏多个按钮同时高亮的修复。补充窄屏快捷键换行、工具栏浮层 Esc 关闭与焦点恢复。 |

#### v1.1.0 发版后选取的更新

| 上游提交 | 本仓库提交 | 合入内容与处理 |
| --- | --- | --- |
| [`beb7c25`](https://github.com/basketikun/infinite-canvas/commit/beb7c256ee1ea86dacb11ef1a1484e5c5b2efdb9) | `27902ce`、`e1fc545`、`c7afeef`、`0661068` | 图片 1K / 2K / 4K 可组合自动比例，复用创作记录时回填参数并保留当前模型。保留模型原始错误说明，复制诊断摘要时排除提示词、素材地址、密钥和原始请求。补充图片参数键盘关闭与焦点恢复。 |
| [`d939450`](https://github.com/basketikun/infinite-canvas/commit/d9394509c07984443a1d09faab726942d3bb13fa) | `ddead7a`、`c67f438` | 适配首页、列表和创作页的宽屏布局，保留精简首页和无限次元品牌。修复窄屏标题遮挡，短屏可滚动到创作输入框。 |
