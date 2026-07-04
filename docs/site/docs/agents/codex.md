# Codex

这一页展示 Codex 风格工具的 OpenAI 兼容 demo 配置。

## 环境变量

```bash
export OPENAI_API_KEY="demo_sk_your_key"
export OPENAI_BASE_URL="https://demo.example.com/v1"
```

PowerShell:

```powershell
$env:OPENAI_API_KEY="demo_sk_your_key"
$env:OPENAI_BASE_URL="https://demo.example.com/v1"
```

## 配置示例

```toml
model = "demo-model"
model_provider = "demo"

[model_providers.demo]
name = "demo"
base_url = "https://demo.example.com/v1"
env_key = "OPENAI_API_KEY"
```

## 验证

运行一次小请求，确认客户端可以读取或调用已配置的模型。
