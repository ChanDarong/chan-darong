<script setup lang="ts">

const route = useRoute()
const siteUrl = useRuntimeConfig().public.siteUrl

const { data: post } = await useAsyncData(`blog-${route.path}`, () =>
  queryCollection('blog').path(route.path).first(),
)

if (!post.value) {
  throw createError({ statusCode: 404, statusMessage: 'Post not found' })
}

useSeoMeta({
  title: post.value.title,
  description: post.value.description,
  ogUrl: `${siteUrl}${route.path}`,
})

useHead({ link: [{ rel: 'canonical', href: `${siteUrl}${route.path}` }] })

</script>

<template>
    <article v-if="post" class="">
        <section class="mb-10">
          <h1 class="text-4xl font-josefin">{{ post.title }}</h1>
          <div class="my-4 flex items-center gap-2">
            <NuxtImg 
              src="/me/darong.jpg"
              alt="CHAN Darong"
              fit="cover"
              width="60"
              height="60"
              class="rounded-full mr-2"
            />
            <div class="flex flex-col justify-center">
              <span class="inline-block">CHAN Darong</span>
              <NuxtTime 
                :datetime="post.date" 
                year="numeric"
                month="short"
                day="numeric"
                class="text-neutral-500 text-sm"
              />
            </div>
            <!-- {{ new Date(post.date).toDateString().slice(0, 10) }} -->
          </div>
          <div class="flex flex-wrap gap-2 mb-5">
            <span v-for="tag in post.tags" :key="tag" class="inline-block text-xs">
              #{{ tag }}
            </span>
          </div>
          <hr>
        </section>
        <ContentRenderer :value="post" class="prose dark:prose-invert max-w-none" />
        <hr class="mt-10 mb-5">
    </article>
</template>
