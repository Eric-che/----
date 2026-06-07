# 相机漂流微信小程序 MVP

这是一个原生微信小程序工程，用于校园“相机漂流”计划。当前版本可直接用微信开发者工具打开，默认使用内置 mock 数据；配置云开发后可以切换到云函数和云数据库。

## 工程结构

- `miniprogram/`：原生小程序页面、样式、数据适配和静态 SVG 视觉资产。
- `cloudfunctions/`：微信云开发函数，函数名与前端 `utils/api.js` 调用保持一致。
- `相机漂流任务需求分析文档.docx`：原始需求文档。

## 已实现能力

- 用户端：首页、活动页、我的页、活动详情、报名确认、作品详情、漂流地图、规则说明。
- 核心流程：活动搜索、状态统计、报名、作品上传占位、点赞、评论、双方交接确认、我的活动提醒。
- 组织者端：小程序内管理入口、活动创建/编辑、参与者队列调整、设备概览、作品审核。
- 数据层：默认 mock 数据；云开发函数和集合名已按 MVP 计划预留。

## 本地预览

1. 打开微信开发者工具。
2. 选择“导入项目”，项目目录选择当前文件夹。
3. `AppID` 可先使用测试号；正式发布前把 `project.config.json` 中的 `appid` 换成真实 AppID。
4. 运行后默认使用 mock 数据，不需要先部署云开发。

## 接入云开发

1. 在微信开发者工具中开通云开发环境。
2. 修改 `miniprogram/app.js` 的 `envId`。
3. 修改 `miniprogram/utils/api.js`，将 `USE_CLOUD` 改为 `true`。
4. 创建集合：
   `users`、`activities`、`participants`、`works`、`comments`、`likes`、`handoffLogs`、`notifications`、`cameras`。
5. 上传并部署 `cloudfunctions/` 下的云函数。

## 后续建议

- 把作品上传从示例 SVG 替换为 `wx.chooseMedia` + `wx.cloud.uploadFile`。
- 在 `uploadWork` 和 `addComment` 云函数中接入微信内容安全能力。
- 为组织者管理补充评论列表、交接异常筛选和订阅消息模板。
