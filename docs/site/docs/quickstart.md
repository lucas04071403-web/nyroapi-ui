# 快速开始

这一页用来验证从创建密钥到配置客户端的 demo 接入流程。

## 准备参数

| 字段 | Demo 值 |
| --- | --- |
| Base URL | `https://demo.example.com/v1` |
| API key | `demo_sk_your_key` |
| Model | `demo-model` |
| Provider name | `demo` |

## Agent 接入

1. 在 [创建 API Key](demo/create-apikey) 中准备一个 demo 密钥。
2. 打开对应客户端的接入文档。
3. 将 demo Base URL 和 API Key 填入客户端的自定义供应商设置。
4. 发送一次小请求，确认客户端可以收到响应。

## 聊天客户端接入

1. 添加一个 OpenAI 兼容的自定义供应商。
2. 供应商名称填写 `demo`。
3. API 地址填写 `https://demo.example.com/v1`。
4. API Key 填写 `demo_sk_your_key`。

## 下一步

- [计费与余额](demo/billing)
- [邀请流程](demo/referral)
- [自托管网关](agents/self-hosted-relay)
