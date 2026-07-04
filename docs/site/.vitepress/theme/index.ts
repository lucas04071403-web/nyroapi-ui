import DefaultTheme from "vitepress/theme";
import type { Theme } from "vitepress";
import DocsTab from "./components/DocsTab.vue";
import DocsTabs from "./components/DocsTabs.vue";
import DashboardLayout from "./DashboardLayout.vue";
import "./custom.css";

export default {
  extends: DefaultTheme,
  Layout: DashboardLayout,
  enhanceApp({ app }) {
    app.component("DocsTabs", DocsTabs);
    app.component("DocsTab", DocsTab);
  }
} satisfies Theme;
