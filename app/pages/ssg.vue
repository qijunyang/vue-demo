<script setup lang="ts">
useHead({ title: 'SSG' })

const { data } = await useAsyncData('ssg-render-time', () => $fetch('/api/render-time'))
</script>

<template>
  <RenderingExample
    title="Static Site Generation"
    description="Nuxt generates this page’s HTML during the production build and serves the same HTML on each request."
    timestamp-label="Generated at (UTC)"
    :timestamp="data?.timestamp"
  />
</template>
