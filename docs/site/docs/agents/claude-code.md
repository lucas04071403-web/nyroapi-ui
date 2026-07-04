# Claude Code

这一页使用 demo 值展示 Claude 风格客户端的接入方式。

## 环境变量

```bash
export ANTHROPIC_AUTH_TOKEN="demo_sk_your_key"
export ANTHROPIC_BASE_URL="https://demo.example.com"
```

PowerShell:

```powershell
$env:ANTHROPIC_AUTH_TOKEN="demo_sk_your_key"
$env:ANTHROPIC_BASE_URL="https://demo.example.com"
```

## 说明

有些客户端需要根地址，有些客户端需要带版本号的地址。demo 文档中保留两种写法，方便对照：

| 客户端模式 | Base URL |
| --- | --- |
| OpenAI 兼容 | `https://demo.example.com/v1` |
| Claude 兼容 | `https://demo.example.com` |
