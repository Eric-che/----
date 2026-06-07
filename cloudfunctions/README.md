# 相机漂流云开发说明

小程序前端默认使用 `miniprogram/utils/mock.js`。接入云开发时：

1. 在 `miniprogram/app.js` 中把 `envId` 改成你的云环境 ID。
2. 在 `miniprogram/utils/api.js` 中把 `USE_CLOUD` 改为 `true`。
3. 在微信开发者工具中逐个上传并部署 `cloudfunctions` 下的函数。
4. 创建集合：`users`、`activities`、`participants`、`works`、`comments`、`likes`、`handoffLogs`、`notifications`、`cameras`。

约定字段优先沿用需求文档中的 camelCase 字段。云数据库会额外使用 `_openid`、`_id`、`createdAt`、`updatedAt`。
