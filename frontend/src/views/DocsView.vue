<template>
  <AppLayout main-class="docs-layout-main">
    <section class="docs-embed-page">
      <iframe
        class="docs-embed-frame"
        :src="docSrc"
        title="NyroAPI documentation"
        allowtransparency="true"
      ></iframe>
    </section>
  </AppLayout>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import AppLayout from '@/components/layout/AppLayout.vue'

const isDark = ref(document.documentElement.classList.contains('dark'))

const docSrc = computed(() => {
  const theme = isDark.value ? 'dark' : 'light'
  return `/demo-docs/index.html?ui_mode=embedded&theme=${theme}&lang=zh-CN`
})

let observer: MutationObserver | null = null

onMounted(() => {
  observer = new MutationObserver(() => {
    isDark.value = document.documentElement.classList.contains('dark')
  })
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['class']
  })
})

onBeforeUnmount(() => {
  observer?.disconnect()
})
</script>

<style scoped>
:global(.docs-layout-main) {
  height: calc(100vh - 5.5rem);
  height: calc(100dvh - 5.5rem);
  min-height: 0;
  padding-bottom: 0;
  overflow: hidden;
}

.docs-embed-page {
  height: 100%;
  min-height: 0;
  overflow: hidden;
}

.docs-embed-frame {
  display: block;
  width: 100%;
  height: 100%;
  min-height: 0;
  border: 0;
  background: transparent;
  color-scheme: light dark;
}

@media (max-width: 768px) {
  :global(.docs-layout-main) {
    height: calc(100vh - 5rem);
    height: calc(100dvh - 5rem);
  }

  .docs-embed-page {
    height: 100%;
  }
}
</style>
