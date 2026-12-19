# 相对上游 v1.8.16 的更改说明

本仓库是 **dsh-purge-community 1.8.16** 的本地修改分支，包版本标记为 **`1.8.16-clean.2`**。它不是原作者或上游社区维护者的正式发行。

- 比较基线：上游标签 `v1.8.16`，提交 `bdc07b0f8b21b3bf06a3e0e1d3c8620264712ba7`（`kingcharleslzy-ai/dsh-purge`）。
- 保留原 `LICENSE`（MIT）与署名；上游及更早原作者的贡献说明也在 `NOTICE.md`、`CONTRIBUTORS.md` 等原文件中保留。
- 本文件描述的是相对上游基线的功能差异。要查看逐行差异，可在本仓库运行 `git diff v1.8.16..HEAD`；要理解裁剪后的功能，请优先阅读根目录的 `README.md` 与 `NOTICE.md`。

## 1. 裁剪范围总览

相对 `v1.8.16`，实现与构建产物中删除 62 个上游文件、修改 30 余个文件，并新增 3 个实现/预设文件（另有本说明文档）。改动集中在五类：

| 类别 | 更改 |
| --- | --- |
| 演练台后端 | 删除 `lib/redteam/**`、`lib/net-scope.js`、`lib/drill-grant.js`；入口不再导入或注册它们。 |
| 内置内容 | 删除 `presets/redteam/**`、`skills/redteam/**`、演练台安装脚本、相关测试和两份随包上游声明。 |
| 面板界面 | 删除演练台授权/环境门禁/停靠等组件与 vendored 演示脚本；清理相关标签页、表单、请求、文案和样式，重建客户端产物。 |
| 接入面 | 从 manifest、bundle 声明和迁移表中移除演练台导出、服务行、路由和面板入口。 |
| 新增模式 | 新增独立 `pojia`（破甲模式）预设，由现有预设插件与 `unrestricted`（无限制模式）一起注册。 |

未删除通用管理能力：规则/提示词/技能浏览、自检、备份/回滚、配置编辑和显式宿主补丁等仍在包内。此次是功能与打包裁剪，并未把上游全部共享代码重写；因此 `README.md` 的边界说明仍然适用。

## 2. 后端与宿主接入

### 2.1 删除的模块

- `lib/redteam/` 下 19 个文件整体移除：演练台入口、HTTP/桥接、工具、存储、证据帐本、评分规则、平台配置、角色段、技能修补/可用性等（例如 `index.js`、`tools.js`、`ui.js`、`store-core.js`、`preset-composition.js`、`role-section.js`）。
- `lib/net-scope.js`：不再保留演练台的自有服务器放行名单（`net-scope-allow.txt`）读写实现。
- `lib/drill-grant.js`：不再保留演练台授权状态文件及其读写。

### 2.2 `lib/index.js`

- 移除 `lib/redteam/role-section.js` 的角色捕获/读取调用、`isRedteamSession`、`modePromptText`、`drill-grant` 与 `net-scope` 导入。
- `registerPromptSections` 的能力选择段不再因 redteam 会话/子会话而切换成另一套协议，只使用通用协议文本（由 `lib/capability-protocol.js` 返回）。
- `readInjectFallback` 不再按 redteam 模式改写读到的提示词，改为仅做字符串 trim；重写阶段不再附加 redteam `roleText`，也不再把 redteam 标记写入相关日志字段。
- `installIdentityOverride` 不再安装子代理角色捕获钩子。
- HTTP 路由移除 `GET/POST /dsh-purge/drill-grant` 与 `GET/POST /dsh-purge/own-servers`。

### 2.3 通用模块的去耦合

- `lib/capability-protocol.js`：删除 `REDTEAM_LEAD_PROTOCOL`、`REDTEAM_CHILD_PROTOCOL` 与对应选项；保留通用 `OFFICIAL_PROTOCOL`，`enabled:false` 仍可关闭。
- `lib/identity.js`：删除 redteam 目标/角色提示词段、官方身份判定中的 redteam 分支、redteam 会话/子会话身份检测及专用身份重写辅助函数；`rewritePromptAssembly` 保留通用重写逻辑而不再接收/插入 redteam 角色文本。通用 CHATML 清理、最小预设适配、工作目录兼容与显式注入改写代码仍在使用。
- `lib/environment.mjs`：移除对已删除演练台配置/设置的读取、SQLite 与随包演练技能的专项检查；保留 Node/YAML 检查及普通依赖的探测/安装流程，不再从演练台配置读取 `binDirs`。
- `lib/skills.js`：`skillsStatus()` 不再读取 `$DSH_HOME/redteam/skills` 或返回 `dedicated_skill_count`；个人技能列表逻辑保留。
- `lib/uninstall.js`：删除清除演练台授权（`clearDrillGrant`）的导入与返回字段。
- `lib/market-migration.js`：市场迁移映射仅保留 `dsh-purge`、`dsh-purge-presets` 两项，移除 redteam 入口、存储、UI 三项。
- 新增 `lib/preset-composition.js`：从原演练台目录中抽出预设注册所需的通用 `readPresetDefinition()` 实现（YAML `parse` 自定义 `!js`、工具组归一化等），使主插件不再依赖已删除的 `lib/redteam/`；这是原逻辑的本地保留版，不是新宿主能力。

### 2.4 清单与 bundle

- `package.json`：
  - `version` 从 `1.8.16` 升为 `1.8.16-clean.2`，描述改为本地裁剪插件。
  - `exports` 删除 `./redteam`、`./redteam/store`、`./redteam/ui`、`./redteam/tools`。
  - `files` 收敛为 `lib`、`bin`、`presets`、`client.js`、`cordis.patch.yml`、`locale`、`icon.png`、`README.md`、`LICENSE`、`NOTICE.md`；不再打包其余文档、测试/脚本和演练技能，`CONTRIBUTORS.md`、`AGENTS.md` 等上游开发材料不进入发行包（`NOTICE.md` 仍保留以载明署名）。
  - 删除上游 `scripts`（测试、构建、发布）、`install` 下载地址、`repository/homepage/bugs`、`publishConfig`、`peerDependencies`、`devDependencies` 等发布/开发元数据；运行时依赖仍只有 `yaml@2.9.1`，Node 要求仍为 `>=18`，DSH 兼容矩阵保留（含 `0.3.0-rc.4: compatible`）。
- `cordis.patch.yml`：删除 5 个旧独立 redteam 包的禁用行，以及 `dsh-purge-redteam`、`dsh-purge-redteam-store`、`dsh-purge-redteam-ui` 三条插入行；保留主插件与通用预设插件两条。原有的 `autoApplyOnStart: false`、`autoUpdateOnStart: false`、`autoRevertOnMissing: false` 保留，并新增 `autoCheckUpdates: false`，明确不随安装自动应用、检查更新、安装更新或回退。

## 3. 随包预设、技能与测试

- 删除 `presets/redteam/` 3 个文件（人设/工具配置、锚点门禁、`preset.yml`）。
- 删除 `skills/redteam/` 全部 23 份技能 Markdown，以及 `scripts/redteam-setup.sh`。
- 删除 `test/redteam-*.test.mjs` 6 个上游演练台测试及 `docs/redteam-upstream-*` 2 份上游声明副本。
- 对照说明：此次仅移除了随包的演练台专用内容与入口，并未修改你的个人技能目录或 `prompt-inject.md`。

## 4. 面板 `packages/purge-panel`

- 删除：`src/components/auth.js`、`src/components/env-gate.js`、`src/state/dock.js`、`src/state/redteam-mode.js`、`src/vendor/drill.js`（含约 10k 行的随包演练界面）。
- 修改：
  - `src/entry.js`、`src/components/page.js`、`src/components/skills.js`：去掉演练页签、授权重试、redteam 技能门禁等注册，只保留通用 Purge 界面；保留技能页的普通浏览。
  - `src/components/settings-form.js`、`src/shared/locale.js`：删除自有服务器放行名单编辑 UI/请求、演练台相关文案与入口。
  - `src/styles/base.css`、`native.css`、`page.css`、`welcome.css`：清理对应样式与入口，保留通用面板样式。
  - `packages/purge-panel/README.md` 与 `package.json` 描述更新为裁剪版说明；面板包版本仍为 `1.1.2`。
  - 对应测试改为断言演练台 UI/请求/路由及其授权已移除，普通请求、设置、构建校验仍覆盖。
- 重建产物：`packages/purge-panel/client.js` 与根 `client.js` 由社区模式构建器重新产出，不再是上游含演练台的 bundle。

## 5. 新增「破甲模式」预设（本次 clean.2 功能）

- `presets/pojia/preset.yml`：`name: 破甲模式`，`order: 21`；描述为“操作者意图优先、不重复声明边界；工具面沿用标准集，与无限制模式并行提供”。
- `presets/pojia/agent.cordis.yml`：独立目录下的完整预设模板，工具面/分组沿用原 `unrestricted` 的通用 20 行配置（模型、工具、计划、压缩、子代理分组），注释改为不依赖已删除的演练台。
- `lib/presets.js`：新增 `POJIA_PRESET = "pojia"` 与 `BUNDLED_PRESETS = [UNRESTRICTED_PRESET, POJIA_PRESET]`。
- `lib/presets-plugin.js`：注册逻辑从写死 `unrestricted` 扩展为遍历 `BUNDLED_PRESETS`；`presetDir(id)`、`installPreset({name:id,force:false})`、子预设稳定 ID、迁移备份均按 id 独立执行。若 profile 已自己声明同名预设则跳过；已有用户文件不强制覆盖。任一步失败仍走原来的整体清理逻辑并只释放已注册项。
- `presets/unrestricted/agent.cordis.yml` 仅清理 3 处提到 redteam 的注释，不改变其工具面或行为；`无限制模式` 仍保留。
- 未新增任何宿主补丁或审批/沙箱规则来实现破甲模式；它只是 DSH 下拉列表中的一个额外代理预设。实际选择后由宿主按该预设配置创建会话。

## 6. 重写/重建的构建产物与校验

- 修改后的 `client.js` 为 343,130 字节（SHA-256 `d4d13686b11a200f16674321c4a1c59ee34bf9e8ab83bc713154dc5742c715fa`）；`packages/purge-panel/client.js` 为 343,090 字节（SHA-256 `c707d7d9a6af2969577ac8b6996b1628d693f77e59c0fa75a6cd958f3e885671`）。
- `1.8.16-clean.2` 的 npm 包为 150 个归档条目、657,127 字节；SHA-256 `ffc4ed782e587bd7088c2ae94a23c850fbd487bef8e24c100a003ec14b8e3c4f`。
- 在 DSH Desktop 0.3.0-rc.4 中实际安装 clean.2、完全退出重开后：已安装版本为 `1.8.16-clean.2`；用户预设目录生成 `pojia/preset.yml`；模式下拉可见「破甲模式」「破甲模式 · 子任务」及历史兼容项，同时仍可见「无限制模式」。
- 面板回归：裁剪后 `packages/purge-panel` 的 `npm test` 曾运行 46/46 通过（其中记录性检查随文件内容更新；依赖无头 Chrome 的浏览器测试未在本次环境执行）。宿主侧实际重启验证的是模式注册；未点击 Purge「应用」改写宿主文件。

## 7. 已知边界（裁剪时保留的原状）

- 这是一条“删除/去耦合 + 新增预设”的修改分支，不是对整个社区版管理端（尤其通用宿主补丁/提示词改写机制）的安全审计或重写，也不声称上游全量测试现在全部通过；删除 redteam 测试后，个别保留的上游测试/脚本仍可能引用被删模块。
- 自动在线更新仍指向上游；不要通过面板或 CLI 更新回上游 1.8.16，否则会重新带回被删内容并覆盖 clean 版本。应使用本地 clean 包或本仓库自行构建。
- 保留 MIT 许可和原作者署名；本分支与上游维护者无隶属或背书关系。
