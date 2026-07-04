<script setup lang="ts">
import { computed, provide, ref, useSlots } from "vue";

const props = defineProps<{
  defaultTab?: string;
}>();

const slots = useSlots();

const tabs = computed(() =>
  (slots.default?.() ?? [])
    .filter((node) => node.type && typeof node.type !== "symbol")
    .map((node, index) => {
      const title = (node.props?.title as string | undefined) ?? `Tab ${index + 1}`;
      const name = (node.props?.name as string | undefined) ?? `tab-${index + 1}`;
      return { title, name };
    })
);

const activeTab = ref(props.defaultTab || tabs.value[0]?.name || "");

provide("docs-tabs-active", activeTab);
</script>

<template>
  <div class="docs-tabs">
    <div class="docs-tabs__nav">
      <button
        v-for="tab in tabs"
        :key="tab.name"
        class="docs-tabs__button"
        :class="{ 'is-active': tab.name === activeTab }"
        type="button"
        @click="activeTab = tab.name"
      >
        {{ tab.title }}
      </button>
    </div>
    <div class="docs-tabs__panel">
      <slot />
    </div>
  </div>
</template>
