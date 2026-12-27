<script setup lang="ts">

const siteUrl = useRuntimeConfig().public.siteUrl

useSeoMeta({
  title: 'Blog',
  description: 'Posts by CHAN Darong on web development, Laravel, and building for the web.',
  ogUrl: `${siteUrl}/blog`,
})

useHead({ link: [{ rel: 'canonical', href: `${siteUrl}/blog` }] })

const { data: posts } = await useAsyncData('blog-index', () =>
  queryCollection('blog').order('date', 'DESC').all(),
)

const tags = computed(() => {
  const set = new Set<string>()
  for (const post of posts.value ?? []) {
    for (const tag of post.tags ?? []) set.add(tag)
  }
  return ['all', ...[...set].sort()]
})

const activeTag = ref('all')
const filteredPosts = computed(() => {
  const all = posts.value ?? []
  if (activeTag.value === 'all') return all
  return all.filter(post => post.tags?.includes(activeTag.value))
})

const formatDate = (date: string | Date) => new Date(date).toISOString().slice(0, 10)

</script>

<template>
    <section>
        <div v-if="tags.length > 1" class="flex flex-wrap gap-4 items-center text-neutral-500">
            <div
                v-for="tag in tags"
                :key="tag"
                class="cursor-pointer px-2 py-1 text-xs"
                :class="{
                    'hover:text-black': activeTag !== tag,
                    'text-white bg-black border-black': activeTag === tag
                }"
                @click="activeTag = tag"
            >
                #{{ tag }}
            </div>
        </div>
        <ul class="flex flex-col" :class="tags.length > 1 ? 'mt-6' : 'mt-10'">
            <li v-for="post in filteredPosts" :key="post.path" class="py-4 border-b border-neutral-300">
                <NuxtLink :to="post.path" class="block w-full">
                    <div class="flex flex-col md:flex-row justify-between">
                        <h2 class="text-lg font-semibold">{{ post.title }}</h2>
                        <code class="text-sm">
                            <NuxtTime 
                                :datetime="post.date" 
                                year="numeric"
                                month="short"
                                day="numeric"
                                class="text-neutral-500"
                            />
                        </code>
                    </div>
                    <p class="text-neutral-500 mt-2">{{ post.description }}</p>
                    <div class="flex flex-wrap gap-2 mt-2">
                        <span v-for="tag in post.tags" :key="tag" class="text-neutral-500 inline-block text-xs">
                            #{{ tag }}
                        </span>
                    </div>
                </NuxtLink>
            </li>
        </ul>
    </section>
</template>
