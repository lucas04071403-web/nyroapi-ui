import { defineConfig } from "vitepress";

export default defineConfig({
  lang: "zh-CN",
  title: "Demo 文档",
  description: "Demo 接入与使用文档。",
  base: "/demo-docs/",
  outDir: "../../frontend/public/demo-docs",
  srcExclude: ["README.md"],
  cleanUrls: true,
  lastUpdated: false,
  themeConfig: {
    siteTitle: false,
    logo: "/favicon.jpg",
    nav: [],
    aside: false,
    search: {
      provider: "local"
    },
    outline: {
      level: [2, 3],
      label: "本页内容"
    },
    docFooter: {
      prev: "上一页",
      next: "下一页"
    },
    sidebar: [
      {
        text: "开始",
        items: [
          { text: "概览", link: "/" },
          { text: "快速开始", link: "/docs/quickstart" },
          { text: "常见问题", link: "/docs/faq" }
        ]
      },
      {
        text: "控制台",
        items: [
          { text: "创建 API Key", link: "/docs/demo/create-apikey" },
          { text: "计费与余额", link: "/docs/demo/billing" },
          { text: "邀请流程", link: "/docs/demo/referral" }
        ]
      },
      {
        text: "Agent 接入",
        items: [
          { text: "CC-Switch", link: "/docs/agents/cc-switch" },
          { text: "Claude Code", link: "/docs/agents/claude-code" },
          { text: "Codex", link: "/docs/agents/codex" },
          { text: "OpenCode", link: "/docs/agents/opencode" },
          { text: "Hermes Agent", link: "/docs/agents/hermes-agent" },
          { text: "自托管网关", link: "/docs/agents/self-hosted-relay" }
        ]
      },
      {
        text: "聊天客户端",
        items: [
          { text: "Cherry Studio", link: "/docs/chatbot/cherry-studio" },
          { text: "RikkaHub", link: "/docs/chatbot/rikkahub" }
        ]
      },
      {
        text: "规范",
        items: [{ text: "使用规范", link: "/docs/tos/usage-policy" }]
      }
    ],
    socialLinks: []
  }
});
