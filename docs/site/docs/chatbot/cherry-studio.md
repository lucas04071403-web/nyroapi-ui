# Cherry Studio

这一页展示自定义 demo 供应商的配置方式。

## 供应商配置

| 字段 | 值 |
| --- | --- |
| 类型 | OpenAI 兼容 |
| 名称 | `demo` |
| API 地址 | `https://demo.example.com/v1` |
| API key | `demo_sk_your_key` |

保存后刷新模型列表，并选择 `demo-model`。

选择供应商类型时，使用 OpenAI 兼容模式：

![Cherry Studio 供应商类型选择](/images/cherry-studio/provider-type-selection.png)

填写 demo API 地址和 API Key：

![Cherry Studio 供应商字段配置](/images/cherry-studio/provider-config-fields.png)

## 排查

如果模型列表无法加载，先检查客户端是否要求填写 `https://demo.example.com` 这类根地址，而不是 `https://demo.example.com/v1`。
