<script setup>
import { useData } from '@/composables/data';
import Card from '../common/card.vue';
import DialogComponent from '../movies/AddMovie.vue'; 
import { Button } from 'primevue';
import { onMounted } from 'vue';
const {isLoading, movies, getMovies, isEmbty} = useData();

onMounted(()=>{
  getMovies();
});
</script>

<template>
  <div class=" flex flex-col  items-center ">
    <h1 class="text-4xl font-bold text-mainCol">Movies Rating App</h1>
    <div class=" ml-auto space-x-2">
      <Button @click="getMovies">Get Movies</button>
      <DialogComponent  />
    </div>
    <div v-show="isLoading" class="justify-center flex">
      Loading movies...
    </div>
    <div v-show="isEmbty" class="justify-center flex">
      no movies to show
    </div>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">  
<div 
v-for="movie in movies" :key="movie.id" >
     <Card :movie="movie"  />
    </div>
    </div>
  
  </div>
</template>
