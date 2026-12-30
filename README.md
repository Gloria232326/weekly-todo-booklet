# 每日待办小册

周一到周日的每日待办记录工具，单文件静态页面，打开即用、无需后端。

## 功能

- **本周记录**：按周一 → 周日 7 列展示，仅显示当周待办；今天高亮标注；可添加待办、勾选完成（划线 + 计入进度）、删除
- **历史记录**：按周倒序归档上一周及更早的待办，含每周日期分布与完成统计；**仅可查看**，复选框禁用，无增删入口
- **本地存储**：数据保存在浏览器 `localStorage`（键名 `weekly_todo_booklet_v1`），刷新不丢失
- **JSON 备份**：顶部「导出 JSON」下载 `weekly-todo-booklet-YYYY-MM-DD.json`（含全部记录）；「导入 JSON」按记录 ID 合并去重（同 ID 以文件为准更新），不会清空现有数据，并校验日期与内容格式
- **离线可用**：零外部依赖，移动端自适应（2 列 / 1 列）

## 使用

直接打开 `index.html`，或访问 GitHub Pages 在线地址：

https://gloria232326.github.io/weekly-todo-booklet/

## CI/CD

`.github/workflows/site-ci.yml` 在每次 push / PR 到 `main` 时执行：

1. **Validate & Build**（Node.js 20）：`node scripts/validate.js` 校验 HTML 结构、内嵌 JS 语法、核心功能与离线依赖 → 构建 `dist/index.html` → 上传构建产物与 Pages 产物
2. **Deploy to GitHub Pages**：仅 `main` 分支 push 时运行，校验通过后自动发布站点

本地运行校验：

```bash
node scripts/validate.js
```
