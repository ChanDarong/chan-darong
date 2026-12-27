<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

// Always use clearError() to navigate away from the error page
const handleError = (path: string) => clearError({ redirect: path })

const { data: latestPost } = await useAsyncData('blog-latest', () =>
  queryCollection('blog').order('date', 'DESC').first(),
)

</script>


<template>
    <NuxtLayout>
        <section class="flex flex-col justify-center">
            <h1 class="text-4xl font-bold mb-4">404</h1>
            <p class="text-lg mb-6" v-if="latestPost">
                You seem to be lost your way. 
                <br>
                If you don't know where to go, you might pay a visit to <a @click="handleError(latestPost?.path)" class="text-green-700 hover:text-blue-700 underline cursor-pointer">my latest posts</a>.
            </p>
            <p v-else>You seem to be lost your way. If you don't know where you are going, you might go back to the <a @click="handleError('/')" class="text-green-700 hover:text-blue-700 underline cursor-pointer">home page</a>.</p>
        </section>
    </NuxtLayout>
</template>