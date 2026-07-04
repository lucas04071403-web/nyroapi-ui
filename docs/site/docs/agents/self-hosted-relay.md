# 自托管网关

这一页作为自托管网关的 demo 参考，用来展示本地部署时的地址组织方式。

## 本地 demo 端点

| 模式 | URL |
| --- | --- |
| 管理后台 | `http://127.0.0.1:8080` |
| OpenAI 兼容 API | `http://127.0.0.1:8080/v1` |
| Claude 兼容 API | `http://127.0.0.1:8080/api` |

## 客户端示例

```bash
export OPENAI_BASE_URL="http://127.0.0.1:8080/v1"
export OPENAI_API_KEY="demo_sk_local_key"
```

本地测试优先使用环境变量，避免把内部网关地址写死在截图或公开页面里。
