<script setup lang="ts">
import { useCounterStore } from '~/stores/counter'

const counter = useCounterStore()
let timer: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  timer = setInterval(() => counter.increment(), 5000)
})

onBeforeUnmount(() => clearInterval(timer))

useHead({ titleTemplate: '%s · Vue Rendering Lab' })
</script>

<template>
  <header class="site-header">
    <div class="header-inner">
      <span class="brand">Vue Rendering Lab</span>
      <nav aria-label="Rendering examples">
        <NuxtLink to="/ssg">SSG</NuxtLink>
        <NuxtLink to="/ssr">SSR</NuxtLink>
        <NuxtLink to="/csr">CSR</NuxtLink>
      </nav>
    </div>
  </header>

  <main class="workspace">
    <NuxtPage />
  </main>
</template>
