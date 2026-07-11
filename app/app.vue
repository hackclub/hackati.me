<template>
  <div></div>
</template>

<script setup>
  const route = useRoute();

  if (process.client) {
    const path = route.path.replace(/^\//, '')
    window.location.href = path ? `https://hackatime.hackclub.com/@${path}` : 'https://hackatime.hackclub.com'
  }
</script>
