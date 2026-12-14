# Lab1 Phase 2 · 第三部分：deepseek harness（dsh）插件

这个仓库对应作业「插件实践与插件式重构」的**第三部分**。

作业要求你们：参考已有的 dsh 插件，结合自己使用智能体的经验，设想并实现一个（或一组）能增强 dsh 能力的插件；建议开源，并尽量发布到 dsh 插件市场。

本仓目前是**按社区常见约定搭好的脚手架**：目录、清单字段和挂载方式先对齐，具体增强点由小组在占位工具之上替换实现。这样不会在还没定主题时就把任务做成无关项目。

## 仓库地址

- GitHub：https://github.com/GanyuCoconut/dsh-plugin-lab1

## 同组另外两部分

| 部分 | 仓库 |
|---|---|
| 第一部分：VSCode SVG 扩展 | https://github.com/GanyuCoconut/svg-vscode-extension |
| 第二部分：命令行 SVG 编辑器插件式重构 | https://github.com/GanyuCoconut/svg-editor-cli |

## 当前脚手架提供了什么

| 文件 | 作用 |
|---|---|
| `package.json` | 插件身份、入口、`dsh.bundle.patch`、以及 `dshx.contributes` 贡献清单 |
| `cordis.patch.yml` | 把本包插入 dsh 的配置层；其中 `name` 必须与包名一致 |
| `dsh.plugin.json` | 兼容一些生态仍会读取的旧式清单 |
| `src/index.ts` | 宿主侧入口：导出 `name` / `apply`，并注册占位工具 `lab1_echo_status` |
| `skills/lab1-plugin-brief/SKILL.md` | 占位技能说明 |

这是一个**仅宿主侧**的最小插件骨架：没有强制带浏览器界面。如果你们最终做的功能需要侧边栏或网页面板，再按现有热门插件补上 client 半边即可。

## 建议的后续步骤（避免跑偏）

1. 先浏览作业里列举的热门插件（或 GitHub 上 `dsh-plugin` 主题），弄清「工具 / 技能 / 界面」分别增强什么。
2. 组内定一个具体增强点（只选一个主功能也行），写进本 README 的「插件设想」一节。
3. 删掉或替换占位工具与技能，更新贡献清单，保证声明与实际注册一致。
4. 按 dsh 文档用本地路径或发布包安装进某个 profile，做一次真实加载验证。
5. 若要上架市场，再补安装说明、截图与许可证信息。

## 插件设想（待组内填写）

- **要解决的痛点：**（一句话）
- **插件做什么：**（用户侧可感知的行为）
- **贡献哪些工具 / 技能 / 界面：**
- **为什么这比作业清单里已有插件更适合我们组：**

## 本地开发提示

```bash
npm install
npm run build
```

安装到 dsh 时，以你们环境里的实际命令为准（社区常见写法是把本地目录以 `file:` 形式加入某个 profile，然后重启该 profile）。宿主升级很快，提交前请对照当下官方或社区文档复核字段名。

## 与小组汇总 README 的关系

每组最终还要交一份汇总说明，写上组号、成员，以及三部分各自的 git 仓库地址。本仓地址填上面的 GitHub 链接即可。
