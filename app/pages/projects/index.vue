<script setup lang="ts">

import projects from '~/data/projects.json'
const siteUrl = useRuntimeConfig().public.siteUrl

useSeoMeta({
  title: 'Projects',
  description: 'Web projects by CHAN Darong — Laravel game topup platforms for clients and personal builds.',
  ogUrl: `${siteUrl}/projects`,
})

useHead({ link: [{ rel: 'canonical', href: `${siteUrl}/projects` }] })

const currentProjects = ref(projects)
const types = ['all', 'personal', 'client']
const activeType = ref('all')

function filterProjectsByType(type: string) {
    activeType.value = type
    if (type === 'all') {
        currentProjects.value = projects
        return
    }
    currentProjects.value = projects.filter(project => project.type === type)
}

</script>
<template>
    <section>
        <div class="flex gap-4 items-center text-neutral-500">
            <div
                v-for="type in types"
                :key="type" 
                class="cursor-pointer px-2 py-1 text-xs uppercase"
                :class="{
                    'hover:text-black': activeType !== type,
                    'text-white bg-black border-black': activeType === type
                }"
                @click="filterProjectsByType(type)"
            >
                # {{ type }}
            </div>
        </div>
        <ul class="flex flex-col gap-4 mt-10">
            <li v-for="project in currentProjects" :key="project.title" class="gap-4 py-4 border-b border-neutral-300">
                <a :href="project.url" target="_blank" rel="noopener noreferrer" class="flex justify-between items-center gap-4 w-full">
                    <div>
                        <h2 class="text-lg">{{ project.title }}</h2>
                        <p class="text-neutral-500">{{ project.description }}</p>
                        <!-- <a :href="project.url" target="_blank" rel="noopener noreferrer" class="underline">
                            Visit Project
                        </a> -->
                    </div>
                    <div>
                        <NuxtImg 
                            :src="project.logo"
                            :alt="project.title"
                            fit="cover"
                            width="50"
                            height="auto"
                            class="min-w-[50px]"
                        />
                    </div>
                </a>
            </li>
        </ul>
    </section>
</template>