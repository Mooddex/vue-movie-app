<script setup>
import { useData } from '@/composables/data';
import Card from '../common/card.vue';
import  AddNewMovie from '../movies/forms/AddNewMovie.vue';
import DialogComponent from '../common/dialog.vue'; // Renamed import
const {isLoading, movies, getMovies, isEmbty} = useData();

</script>

<template>
  <div class=" flex flex-col  items-center ">
    <h1 class="text-4xl font-bold text-mainCol">Movies Rating App</h1>
    <div class=" ml-auto mt-2">
      <button @click="getMovies">Get Movies</button>
      <DialogComponent  />
    </div>
    <div v-show="isLoading" class="justify-center flex">
      Loading movies...
    </div>
    <div v-show="isEmbty" class="justify-center flex">
      no movies to show
    </div>
    <div
    v-for="movie in movies" :key="movie.id" 
    class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ">
        <Card :movie="movie"  />
    </div>
    <AddNewMovie></AddNewMovie>
  </div>
</template>
