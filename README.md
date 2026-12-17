# dsh-plugin-lab1（dsh-lab-gate）

Lab1 Phase 2 第三部分：一个面向 **课程多仓库联合验收** 的 deepseek harness（dsh）插件。

## 要解决的痛点

小组作业常拆成多个 GitHub 仓库。联合验收时，智能体若只靠聊天记录，很容易漏掉「PR 还没合并」「CLI 没有 `p2` 标签」「关键文档路径不存在」这类硬问题。

## 插件做什么

安装后，智能体可调用两个工具：

1. `lab_repo_snapshot`：查看某个公开仓库的标签、最近 PR、默认分支推送时间。  
2. `lab_acceptance_checklist`：按本课三仓结构做齐套检查（VSCode 扩展 / CLI+`p2` / 本 dsh 插件），返回每仓是否通过及缺失项。

并附带技能 `lab-acceptance`，约定验收提问顺序。

## 仓库地址

- 本插件：https://github.com/GanyuCoconut/dsh-plugin-lab1  
- CLI：https://github.com/GanyuCoconut/svg-editor-cli  
- VSCode 扩展：https://github.com/GanyuCoconut/svg-vscode-extension  

## 安装（示意）

```bash
npm install
npm run build
```

再按你本机 dsh 版本，把本目录以 `file:` 形式加入某个 profile（或发布为 npm 包后安装），然后重启该 profile。可选配置：

```yaml
# cordis.patch.yml / profile 中的 config
defaultOwner: GanyuCoconut
githubToken: ""   # 可选；公开仓可不填
```

## 目录

| 路径 | 作用 |
|---|---|
| `src/index.ts` | 宿主入口，注册两个工具 |
| `cordis.patch.yml` | 挂载本包 |
| `dsh.plugin.json` / `package.json` 的 `dshx.contributes` | 贡献清单（须与注册一致） |
| `skills/lab-acceptance/` | 联合验收技能 |
| `skills/lab1-plugin-brief/` | 插件简介技能 |

## 为什么做这个而不是再做一个侧边栏

作业清单里已有大量 UI / 浏览器 / 视觉类插件。本组缺的是「对着三个交作业仓库做齐套检查」的能力，和第一、二部分的交付物直接相关，智能体在收尾对话里就能用上。
