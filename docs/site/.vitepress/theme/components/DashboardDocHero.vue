<script setup lang="ts">
import { computed } from "vue";
import { useData, useRoute } from "vitepress";

const { page } = useData();
const route = useRoute();

const sectionLabel = computed(() => {
  const path = route.path;
  if (path === "/") return "概览";
  if (path.startsWith("/docs/agents/")) return "Agent 接入";
  if (path.startsWith("/docs/chatbot/")) return "聊天客户端";
  if (path.startsWith("/docs/demo/")) return "控制台";
  if (path.startsWith("/docs/tos/")) return "规范";
  return "文档";
});

const pageTitle = computed(() => page.value.title || "Demo 文档");

const description = computed(() => {
  const path = route.path;
  if (path === "/") return "查看 demo 的开通流程、API 配置、计费示例和客户端接入方式。";
  if (path.startsWith("/docs/agents/")) return "面向 Agent 工具、命令行客户端和网关式接入的 demo 配置示例。";
  if (path.startsWith("/docs/chatbot/")) return "面向桌面端和移动端聊天客户端的 demo 配置示例。";
  if (path.startsWith("/docs/demo/")) return "展示 demo 账户、API Key、计费和邀请流程，不包含生产名称或真实 URL。";
  if (path.startsWith("/docs/tos/")) return "展示 demo 场景下的使用边界、安全要求和操作约定。";
  return "当前页面的 demo 文档。";
});
</script>

<template>
  <section class="demo-doc-hero">
    <div class="demo-doc-hero__eyebrow">
      <span>{{ sectionLabel }}</span>
    </div>
    <p class="demo-doc-hero__title">{{ pageTitle }}</p>
    <p class="demo-doc-hero__desc">{{ description }}</p>
  </section>
</template>
