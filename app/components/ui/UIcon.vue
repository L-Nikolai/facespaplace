<script setup lang="ts">
// Иконки — инлайн-SVG без иконочных библиотек (CONTEXT §7: минимум зависимостей, INP).
type IconName =
  | 'phone'
  | 'whatsapp'
  | 'telegram'
  | 'star'
  | 'pin'
  | 'clock'
  | 'chevron-down'
  | 'check'
  | 'shield'
  | 'award'

interface IconDef {
  paths: string[]
  filled?: boolean
}

const props = withDefaults(
  defineProps<{
    name: IconName
    size?: number
  }>(),
  { size: 16 },
)

const icons: Record<IconName, IconDef> = {
  phone: {
    paths: [
      'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z',
    ],
  },
  whatsapp: {
    paths: [
      'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z',
    ],
  },
  telegram: {
    paths: ['M22 2 11 13', 'M22 2 15 22l-4-9-9-4Z'],
  },
  star: {
    filled: true,
    paths: [
      'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
    ],
  },
  pin: {
    paths: ['M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z', 'M12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z'],
  },
  clock: {
    paths: ['M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z', 'M12 6v6l4 2'],
  },
  'chevron-down': {
    paths: ['M6 9l6 6 6-6'],
  },
  check: {
    paths: ['M20 6 9 17l-5-5'],
  },
  shield: {
    paths: ['M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z'],
  },
  award: {
    paths: ['M12 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z', 'M15.5 13 17 22l-5-3-5 3 1.5-9'],
  },
}

const icon = computed(() => icons[props.name])
</script>

<template>
  <svg
    :width="props.size"
    :height="props.size"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    class="u-icon"
  >
    <path
      v-for="(d, index) in icon.paths"
      :key="index"
      :d="d"
      :fill="icon.filled ? 'currentColor' : 'none'"
      :stroke="icon.filled ? 'none' : 'currentColor'"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
</template>

<style lang="scss" scoped>
.u-icon {
  flex-shrink: 0;
  display: inline-block;
  vertical-align: -0.15em;
}
</style>
