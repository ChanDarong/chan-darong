<script setup lang="ts">

const { data: about } = await useAsyncData(`about`, () =>
  queryCollection('about').first(),
)

</script>

<template>
    <header class="flex flex-col-reverse gap-5 lg:gap-3 py-5 lg:flex-row justify-around items-center">
        <div class="flex flex-col gap-3">
            <h1 class="text-5xl font-bibo-caps text-center lg:text-start">{{ about?.my_name }}</h1>
            <p class="text-2xl text-neutral-500 font-josefin text-center lg:text-start">{{ about?.my_position }}</p>
            <div class="flex gap-3 justify-center lg:justify-start">
                <a href="https://github.com/ChanDarong" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                    <Icon name="uil:github" size="24" class="text-[#737373]   hover:text-black" />
                </a>
                <a href="https://t.me/DarongCHAN" target="_blank" rel="noopener noreferrer" aria-label="Telegram">
                    <Icon name="uil:telegram" size="24" class="text-[#737373] hover:text-black" />
                </a>
            </div>
        </div>
        <div>
            <NuxtImg 
                :src="about?.image || '/me/darong.jpg'"
                :alt="about?.my_name || 'CHAN Darong'"
                fit="cover"
                width="160"
                height="160"
                class="rounded-lg"
            />
        </div>
    </header>
    <nav class="uppercase tracking-widest text-xs py-5 sticky top-0 bg-neutral-100/90 z-10">
        <ul class="flex gap-4 justify-center">
            <li><NuxtLink to="/" class="nav-link">Home</NuxtLink></li>
            <li><NuxtLink to="/projects" class="nav-link">Projects</NuxtLink></li>
            <li><NuxtLink to="/blog" class="nav-link">Blog</NuxtLink></li>
        </ul>
    </nav>
    <div class="flex justify-center">
        <!-- <hr class="w-[60%]"> -->
        <div class="font-tacteing text-5xl">3</div>
    </div>
</template>