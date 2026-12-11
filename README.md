# GRID/64 — 赛车模型档案

网站展示苏益宏的个人赛车模型收藏。首页下滑进入 Archive。用 **Filter & display / 筛选与陈列** 按赛事、组别、模型品牌或相簿浏览，点开卡片看模型照片和实车资料。**More / 更多** 收录观赛故事、制作手记和比较。右上角 **中文 / EN** 切换语言。

## 发布与维护

正式站为 [grid-64.github.io](https://grid-64.github.io/)，部署仓库为 `grid-64/grid-64.github.io`。GitHub Actions 使用 `main` 分支并只发布 `dist/` 目录。

藏品通过发布仓库维护。更新 `dist/collection/index.json` 时保留现有档案，并把新照片放在 `dist/collection/photos/`。Pages 构建会为首页、藏品预览和参考图片生成相应尺寸的 WebP。用户在详情中仍能浏览原有模型照片和来源。
