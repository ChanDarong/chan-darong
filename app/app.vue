<script setup lang="ts">

useHead({
  htmlAttrs: { lang: 'en' },
  titleTemplate: (title?: string | null) =>
    title?.includes('CHAN Darong') ? title : `${title ?? 'CHAN Darong'} · CHAN Darong`,
  link: [{ rel: 'icon', href: '/favicon.ico' }],
})

useSeoMeta({
  ogSiteName: 'CHAN Darong',
  twitterCard: 'summary',
})

</script>

<template>
    <NuxtLayout>
        <NuxtPage />
    </NuxtLayout>
</template>
