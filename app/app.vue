<template>
  <div></div>
</template>

<script setup>
  const route = useRoute()
  
  if (process.client) {
    window.location.href = `https://hackatime.hackclub.com/@${route.path.startsWith('/') ? route.path.slice(1) : route.path}`
  }
</script>
