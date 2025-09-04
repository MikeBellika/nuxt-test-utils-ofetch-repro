<script setup lang="ts">
async function fetcher() {
  const fetcher = $fetch.create({});
  await fetcher("/test/");
}
async function customFetcher() {
  const fetcher = $fetch.create({
    onRequest() {},
  });
  await fetcher("/test/");
}
</script>
<template>
  <div>
    <button data-testid="normal-fetcher" @click="fetcher">fetch</button>
    <button data-testid="custom-fetcher" @click="customFetcher">fetch</button>
  </div>
</template>
