<script setup lang="ts">
useHead({ title: 'SSR' })

const { data } = await useAsyncData('ssr-render-time', () => $fetch('/api/render-time'))
</script>

<template>
  <RenderingExample
    title="Server-Side Rendering"
    description="Nuxt renders this page’s HTML on the server each time the browser requests the page directly."
    timestamp-label="Server data fetched at (UTC)"
    :timestamp="data?.timestamp"
  />
</template>
