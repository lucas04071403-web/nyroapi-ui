<script setup lang="ts">
import DefaultTheme from "vitepress/theme";
import DashboardEmbedState from "./components/DashboardEmbedState.vue";
import DashboardInPageOutline from "./components/DashboardInPageOutline.vue";

const { Layout } = DefaultTheme;
</script>

<template>
  <Layout>
    <template #doc-before>
      <DashboardEmbedState />
      <DashboardInPageOutline />
    </template>
  </Layout>
</template>
