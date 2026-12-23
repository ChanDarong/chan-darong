<script setup lang="ts">
const siteUrl = useRuntimeConfig().public.siteUrl

useSeoMeta({
  title: 'Blog',
  description: 'Posts by CHAN Darong on web development, Laravel, and building for the web.',
  ogUrl: `${siteUrl}/blog`,
})

useHead({ link: [{ rel: 'canonical', href: `${siteUrl}/blog` }] })
</script>

<template>
    <section>
        <div class="relative py-20">
            <p class="text-center">I haven't written any blog posts yet!</p>
        </div>
    </section>
</template>