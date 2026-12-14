<script setup lang="ts">
useHead({ title: 'CSR' })

const timestamp = new Date().toISOString()
</script>

<template>
  <RenderingExample
    title="Client-Side Rendering"
    description="The server sends an HTML shell and the browser renders this page after its JavaScript loads."
    timestamp-label="Page initialized at (UTC)"
    :timestamp="timestamp"
  />
</template>
