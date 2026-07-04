# OpenCode

这一页展示 demo 供应商配置。

```json
{
  "model": "demo/demo-model",
  "small_model": "demo/demo-small-model",
  "provider": {
    "demo": {
      "name": "demo",
      "npm": "@ai-sdk/openai-compatible",
      "options": {
        "baseURL": "https://demo.example.com/v1",
        "apiKey": "demo_sk_your_key"
      }
    }
  }
}
```

测试 UI 和文档布局时，供应商 ID 先保持为 `demo`。
