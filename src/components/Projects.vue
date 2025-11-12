<template>
    <section class="pb-5" id="projects">
        <h1 class="mt-5 mb-5 pb-4 text-center">My Projects</h1>

        <div class="card-deck my-5 justify-content-center" v-for="(group, index) in chunkedProjects" :key="index">
            <ProjectCard v-for="project in group" :key="project.id" :project="project" />
        </div>

    </section>
</template>

<script setup>
import { computed } from 'vue';
import projects from '../data/projects.json';
import ProjectCard from './ProjectCard.vue';

const chunkSize = 3;

const chunkedProjects = computed(() => {
    const chunks = [];

    for (let i = 0; i < projects.length; i += chunkSize) {
        chunks.push(projects.slice(i, i + chunkSize))
    }

    return chunks;
})


</script>