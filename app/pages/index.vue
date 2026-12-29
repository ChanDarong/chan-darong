<script setup lang="ts">
const siteUrl = useRuntimeConfig().public.siteUrl
const description = 'Portfolio of CHAN Darong, a web developer in Siem Reap, Cambodia specializing in Laravel — building websites, systems, and APIs with reliable, maintainable code.'

useSeoMeta({
  title: 'CHAN Darong — Laravel Web Developer in Siem Reap, Cambodia',
  description,
  ogUrl: siteUrl,
  ogType: 'website',
})

useHead({
  link: [{ rel: 'canonical', href: siteUrl }],
  script: [{
    type: 'application/ld+json',
    textContent: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'CHAN Darong',
      jobTitle: 'Web Application Developer',
      url: siteUrl,
      image: `${siteUrl}/me/darong.jpg`,
      sameAs: ['https://github.com/ChanDarong'],
      address: { '@type': 'PostalAddress', addressLocality: 'Siem Reap', addressCountry: 'KH' },
    }),
  }],
})

const { data: about } = await useAsyncData(`about`, () =>
  queryCollection('about').first(),
)

</script>

<template>
    <section>
        <template v-if="about">
            <ContentRenderer :value="about" class="prose dark:prose-invert max-w-none" />
        </template>
        <template v-else>
            <p class="mb-4">
                Hello! My name is CHAN Darong. I'm a web developer specializing in Laravel. I build websites, systems, and APIs with a focus on functionality, structure, and maintainability. I comfortable working with backend systems and database structures, with a strong focus on delivering reliable and efficient code. I enjoy solving complex problems and continuously improving existing systems.
            </p>
            <p class="mb-4">
                Currently, I'm working full-time as a Laravel developer in Siem Reap, Cambodia. I contribute to the creation and maintenance of web applications, ensuring they meet high standards of performance and reliability.
            </p>
        </template>
    </section>

    <section class="mt-10">
        <h2 class="text-2xl font-semibold mb-4">Experience</h2>
        <ul class="flex flex-col gap-4">
            <li class="mb-2">
                <div class="flex flex-col md:flex-row justify-between">
                    <div>
                        <strong>Freelance Web Developer</strong> for some game Topup Website
                    </div>
                    <code class="text-sm">2026 - Present</code>
                </div>
                <p class="text-neutral-500 text-sm mt-2">
                    Developing and maintaining web applications for few clients, providing custom solutions to meet their website needs.
                </p>
            </li>
            <li class="mb-2">
                <div class="flex flex-col md:flex-row justify-between">
                    <div>
                        <strong>Laravel Developer</strong> at <a href="https://eocambo.com/" target="_blank" class="text-orange-500 underline">eOcambo Technology</a>
                    </div>
                    <code class="text-sm">2022 - September 2026</code>
                </div>
                <p class="text-neutral-500 text-sm mt-2">
                    From internship to senior developer, I have been involved in various projects, contributing to the development of web applications and APIs using Laravel. My responsibilities included coding, testing, and deploying applications, as well as collaborating with team members to ensure project success.
                </p>
            </li>
        </ul>
    </section>

    <section class="mt-10">
        <h2 class="text-2xl font-semibold mb-4">Education</h2>
        <ul class="flex flex-col gap-4">
            <li class="mb-2">
                <div class="flex flex-col md:flex-row justify-between">
                    <div>
                        <strong>Bachelor of Computer Science</strong>
                    </div>
                    <code class="text-sm">2021 - 2024</code>
                </div>
                <p class="text-neutral-500 text-sm mt-2 capitalize">Build bright university Siem Reap</p>
            </li>
            <li class="mb-2">
                <div class="flex flex-col md:flex-row justify-between">
                    <div>
                        <strong>High School Diploma</strong>
                    </div>
                    <code class="text-sm">2015 - 2021</code>
                </div>
                <p class="text-neutral-500 text-sm mt-2 capitalize">Puok High School</p>
            </li>
        </ul>
    </section>
</template>