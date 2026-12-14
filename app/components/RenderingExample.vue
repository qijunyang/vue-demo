<script setup lang="ts">
import { useCounterStore } from '~/stores/counter'

defineProps<{
  title: string
  description: string
  timestampLabel: string
  timestamp?: string
}>()

const counter = useCounterStore()
</script>

<template>
  <section class="example">
    <h1>{{ title }}</h1>
    <p class="description">
      {{ description }}
    </p>

    <dl class="details">
      <div class="detail">
        <dt>Shared Pinia count</dt>
        <dd class="count" data-testid="count">{{ counter.count }}</dd>
        <dd class="hint">Increases by 1 every 5 seconds.</dd>
      </div>
      <div class="detail">
        <dt>{{ timestampLabel }}</dt>
        <dd>
          <time v-if="timestamp" :datetime="timestamp">{{ timestamp }}</time>
          <span v-else>Unavailable</span>
        </dd>
      </div>
    </dl>
  </section>
</template>
