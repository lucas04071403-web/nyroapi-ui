# 常见问题

## 这是生产文档吗？

不是。这里是一套 demo 文档，所有名称、端点、密钥和账户示例都只是占位。

## Base URL 应该填什么？

OpenAI 兼容客户端使用 `https://demo.example.com/v1`。如果客户端要求填写根地址，则使用 `https://demo.example.com`。

## API Key 字段填什么？

测试页面和接入流程时可以填写 `demo_sk_your_key`。只有在真实服务域名和密钥流程确定后，才替换成正式值。

## 文档可以放在主应用里吗？

可以。文档构建后输出到 `frontend/public/demo-docs`，主前端通过 `/docs` 路由嵌入展示。
