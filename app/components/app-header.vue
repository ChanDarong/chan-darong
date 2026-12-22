<template>
    <header class="flex flex-col-reverse gap-3 py-5 lg:flex-row justify-around items-center">
        <div class="flex flex-col gap-3">
            <h1 class="text-5xl font-bold">CHAN Darong</h1>
            <p class="text-2xl text-neutral-500">Web Application Developer</p>
        </div>
        <div>
            <NuxtImg 
                src="/me/darong.jpg"
                alt="CHAN Darong"
                fit="cover"
                width="160"
                height="160"
            />
        </div>
    </header>
    <nav class="uppercase tracking-widest text-xs py-5 sticky top-0 bg-neutral-200/90 z-10">
        <ul class="flex gap-4 justify-center">
            <li><NuxtLink to="/" class="nav-link">Home</NuxtLink></li>
            <li><NuxtLink to="/projects" class="nav-link">Projects</NuxtLink></li>
            <li><NuxtLink to="/blog" class="nav-link">Blog</NuxtLink></li>
        </ul>
    </nav>
</template>