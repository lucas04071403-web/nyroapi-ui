<script setup lang="ts">
import { onMounted } from "vue";

function getPreferredTheme() {
  if (typeof window === "undefined") return "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyEmbedState() {
  if (typeof window === "undefined") return;

  const url = new URL(window.location.href);
  const uiMode = url.searchParams.get("ui_mode") || "standalone";
  const theme = url.searchParams.get("theme") || getPreferredTheme();
  const lang = url.searchParams.get("lang");

  document.documentElement.dataset.uiMode = uiMode;
  document.documentElement.dataset.embedTheme = theme === "light" ? "light" : "dark";

  if (lang) {
    document.documentElement.lang = lang.startsWith("zh") ? "zh-CN" : lang;
  }
}

onMounted(() => {
  applyEmbedState();
});
</script>

<template></template>
