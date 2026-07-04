# CC-Switch

这一页展示手动添加 demo 供应商的配置方式。

## 安装包选择

Windows 场景可以选择安装包版本：

![Windows 安装包选择](/images/cc-switch/windows-installer-selection.png)

Linux 场景可以选择 AppImage 文件：

![Linux 安装包选择](/images/cc-switch/linux-installer-selection.png)

## 导入入口

如果客户端支持从控制台导入配置，可以从 API Key 页面进入导入流程：

![导入到 CC-Switch 的入口](/images/cc-switch/import-to-cc-switch.png)

导入弹窗会展示要写入客户端的供应商信息：

![导入到 CC-Switch 的弹窗](/images/cc-switch/import-to-cc-switch-dialog.png)

## 供应商字段

```text
Provider name: demo
API address: https://demo.example.com
API key: demo_sk_your_key
Model: demo-model
```

![CC-Switch 手动配置字段](/images/cc-switch/manual-provider-fields.png)

## 检查清单

1. 添加自定义供应商。
2. 填入 demo API 地址。
3. 填入 demo API Key。
4. 保存后将当前供应商切换为 `demo`。
