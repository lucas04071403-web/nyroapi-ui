<script setup lang="ts">
import { computed, inject, type Ref } from "vue";

const props = defineProps<{
  title: string;
  name: string;
}>();

const activeTab = inject<Ref<string>>("docs-tabs-active");
const visible = computed(() => activeTab?.value === props.name);
</script>

<template>
  <div v-show="visible">
    <slot />
  </div>
</template>
