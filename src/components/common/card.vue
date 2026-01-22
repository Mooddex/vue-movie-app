<script setup lang="ts">
import StreamlinePlumpColorRecycleBin2 from "~icons/streamline-plump-color/recycle-bin-2";
import StarRating from "vue-star-rating";
import type { Movie } from "@/types/movies";
import { useData } from "@/composables/data";
import EditMovie from "../movies/EditMovie.vue";
import { useToast } from "primevue/usetoast"; 

// -----
const toast = useToast();

const props = defineProps<{
  movie: Movie;
}>();

const { deleteMovie } = useData();

const handleDelete  = async () => {
  try {
    await deleteMovie(props.movie); 
    toast.add({
      severity: 'success',
      summary: 'Deleted',
      detail: `${props.movie.name} deleted successfully`,
      life: 3000,
    });
  } catch (error) {
    console.log(error);
    toast.add({
      severity: 'error',
      summary: 'Error',
      detail: `Failed to delete ${props.movie.name}`,
      life: 3000
    });
  }
};

</script>

<template>
  <div class="group relative flex flex-col h-full overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-300 hover:shadow-xl border border-gray-100">
    <div class="aspect-video overflow-hidden bg-gray-100 h-90">
      <img 
        :src="movie.image" 
        :alt="movie.name" 
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" 
      />
    </div>
    <div class="flex flex-1 flex-col p-4">
      <div class="mb-3 flex items-start justify-between gap-2">
        <h1 class="text-lg font-bold text-gray-900 line-clamp-1" :title="movie.name">
          {{ movie.name }}
        </h1>
        <span 
          class="shrink-0 rounded-full px-2 py-0.5 text-xs font-bold" 
          :class="movie.inTheaters ? 'bg-teal-100 text-teal-700' : 'bg-gray-100 text-gray-500'"
        >
          {{ movie.inTheaters ? 'In Theaters' : 'Not in Theaters' }}
        </span>
      </div>
      
      <div class="mb-3 flex flex-wrap gap-1.5">
        <span 
          class="rounded-md bg-cyan-600/10 px-2 py-1 text-xs font-medium text-cyan-700" 
          v-for="genre in movie.genres" 
          :key="genre"
        >
          {{ genre }}
        </span>
      </div>

      <p class="mb-4 text-sm text-gray-600 line-clamp-3">
        {{ movie.description }}
      </p>

      <div class="mt-auto flex items-center justify-between border-t border-gray-100 pt-3">
        <div class="flex flex-col">
          <span class="text-xs font-medium text-gray-500">Rating ({{ movie.rating }}/5)</span>
          <star-rating
            v-model:rating="movie.rating"
            :increment="0.5"
            :star-size="18"
            :show-rating="false"
            active-color="#fbbf24"
            :read-only="true"
          ></star-rating>
        </div>
        <div class="flex gap-2">
          <button 
            @click="handleDelete"
            class="rounded-full bg-gray-100 p-2 text-gray-600 transition-colors hover:bg-red-100 hover:text-red-600"
            title="Delete movie"
          >
            <StreamlinePlumpColorRecycleBin2 class="text-sm" />
          </button>
          <EditMovie :movie="movie" />
        </div>
      </div>
    </div>
  </div>
</template>