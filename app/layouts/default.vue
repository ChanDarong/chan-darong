<script setup lang="ts">

useHead({
  bodyAttrs: { class: ['bg-neutral-200'] }
})

</script>

<template>
    <div class="flex min-h-screen flex-col w-full max-w-3xl mx-auto px-5">
        <AppHeader />
        <div class="py-10">
            <slot />
        </div>
        <AppFooter class="mt-auto" />
    </div>
</template>