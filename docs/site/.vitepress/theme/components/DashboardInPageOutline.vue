<script setup lang="ts">
import { computed } from "vue";
import { useData, useRoute, withBase } from "vitepress";

type SidebarItem = {
  text?: string;
  link?: string;
  items?: SidebarItem[];
};

type SidebarGroup = {
  text?: string;
  items?: SidebarItem[];
};

type FlatLink = {
  text: string;
  link: string;
  depth: number;
};

const { theme } = useData();
const route = useRoute();

function normalizePath(path?: string) {
  if (!path) return "/";
  const [pathname] = path.split("#");
  if (!pathname || pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

function flattenLinks(items?: SidebarItem[], depth = 0): FlatLink[] {
  if (!items) return [];

  return items.flatMap((item) => {
    const current =
      item.text && item.link
        ? [{ text: item.text, link: item.link, depth }]
        : [];
    const nested = item.items ? flattenLinks(item.items, depth + 1) : [];
    return [...current, ...nested];
  });
}

const currentPath = computed(() => normalizePath(route.path));

function embedSearch() {
  if (typeof window === "undefined") return "";

  const current = new URL(window.location.href);
  const params = new URLSearchParams();

  ["ui_mode", "theme", "lang"].forEach((key) => {
    const value = current.searchParams.get(key);
    if (value) params.set(key, value);
  });

  const search = params.toString();
  return search ? `?${search}` : "";
}

function navHref(link: string) {
  return `${withBase(link)}${embedSearch()}`;
}

const sidebarGroups = computed(() => {
  const rawSidebar = theme.value.sidebar;
  const groups = Array.isArray(rawSidebar) ? (rawSidebar as SidebarGroup[]) : [];

  return groups
    .map((group) => ({
      text: group.text || "Docs",
      items: flattenLinks(group.items)
    }))
    .map((group) => ({
      ...group,
      isCurrent: group.items.some(
        (item) => normalizePath(item.link) === currentPath.value
      )
    }))
    .filter((group) => group.items.length > 0);
});
</script>

<template>
  <section v-if="sidebarGroups.length" class="demo-inline-outline">
    <div class="demo-inline-outline__title">文档目录</div>

    <div
      v-for="group in sidebarGroups"
      :key="group.text"
      class="demo-inline-outline__group"
      :class="{ 'is-current': group.isCurrent }"
    >
      <div class="demo-inline-outline__group-title">{{ group.text }}</div>

      <nav class="demo-inline-outline__list" :aria-label="group.text">
        <a
          v-for="item in group.items"
          :key="item.link"
          class="demo-inline-outline__link"
          :class="{ 'is-active': normalizePath(item.link) === currentPath }"
          :href="navHref(item.link)"
          :style="{ paddingInlineStart: `${14 + item.depth * 14}px` }"
        >
          <span>{{ item.text }}</span>
        </a>
      </nav>
    </div>
  </section>
</template>
