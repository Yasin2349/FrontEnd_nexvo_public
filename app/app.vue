<template>
  <NuxtLayout :name="currentLayout">
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup>
import { useRoute } from '#app'
import { computed } from 'vue'

const route = useRoute()

const currentLayout = computed(() => {
  return route.path.startsWith('/auth') ? 'auth' : 'default'
})
</script>
<style>
@font-face {
  font-family: 'Vazir';
  src: url("@/public/fonts/Vazir.ttf") format("truetype");
  font-weight: normal;
  font-style: normal;
}
* {
  font-family: 'Vazir', sans-serif;
}
</style>