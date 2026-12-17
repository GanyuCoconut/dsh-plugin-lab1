---
name: lab1-plugin-brief
description: Explain what dsh-plugin-lab1 (dsh-lab-gate) provides for Lab1 Phase 2.
---

# dsh-plugin-lab1 说明

本插件面向「多仓库课程作业联合验收」场景。

它提供两个工具：

1. `lab_repo_snapshot`：查看某个公开 GitHub 仓库的标签与最近 PR。
2. `lab_acceptance_checklist`：按 Lab1 Phase 2 的三仓结构，检查关键路径是否存在、CLI 是否有 `p2`、是否还有未合并 PR。

配套技能 `lab-acceptance` 描述推荐的验收提问流程。
