---
name: lab-acceptance
description: Run joint acceptance checks for Lab1 Phase 2 multi-repo submissions using lab_repo_snapshot and lab_acceptance_checklist.
---

# Lab 联合验收技能

当用户要做课程实验的联合验收、检查三个仓库是否齐套时，按下面顺序使用本插件工具：

1. 先调用 `lab_acceptance_checklist`（可传 `owner`，默认 `GanyuCoconut`）。
2. 对失败的仓库再调用 `lab_repo_snapshot`，查看标签、最近 PR 与推送时间。
3. 向用户用正常人能听懂的话汇报：哪一块过了、哪一块缺文件/还有未合并 PR、CLI 是否已有 `p2` 标签。
4. 提醒人工仍需确认：小组汇总里的组号与真实姓名学号、VSCode 截图是否清晰、dsh 插件是否在本机 profile 里实际加载过。

不要编造仓库状态；以工具返回的 JSON 为准。
