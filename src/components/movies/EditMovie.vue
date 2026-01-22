<script setup lang="ts">
import { ref } from "vue";
import Dialog from "primevue/dialog";
import Button from "primevue/button";
import NotoV1Pen from "~icons/noto-v1/pen";
import type { Movie } from "@/types/movies";
import { useData } from "@/composables/data";
import { useToast } from "primevue/usetoast"; 

const toast = useToast();
const visible = ref(false);
const genreOptions = ['Drama', 'Action', 'Comedy', 'Horror'];
const {editMovie} = useData();
const isSubmitting = ref(false)
const props = defineProps<{
  movie: Movie;
}>();

// Create a form data ref to hold the editable values
const formData = ref({
  id: props.movie.id,  
  name: props.movie.name,
  description: props.movie.description,
  image: props.movie.image,
  genres: props.movie.genres,
  rating: props.movie.rating,
  inTheaters: props.movie.inTheaters
});

const handleSubmit = async () => {
  console.log("submitted", formData.value);
   if(isSubmitting.value)return;
   isSubmitting.value = true;
   try
   {
    await editMovie(formData.value);
   toast.add({
     severity: 'success',
     summary: 'Updated',  // ← This was missing!
     detail: `${formData.value.name} has been edited`,
     life: 4000
   });
      visible.value = false;
   }catch (error) {
     console.error('Edit error:', error);
     toast.add({
       severity: 'error',
       summary: 'Error',
       detail: `Failed to edit ${formData.value.name}`,
       life: 4000
     });
   }finally{isSubmitting.value = false}
};
</script>

<template>
  <button
  class="rounded-full bg-gray-100 p-2 text-gray-600 transition-colors hover:bg-blue-100 hover:text-blue-600 cursor-pointer"
  @click="visible = true"
  title="Edit movie"
>
  <NotoV1Pen class="text-sm" />
</button>
  <Dialog
    v-model:visible="visible"
    modal
    header="Edit Movie"
    :style="{ width: '25rem' }"
  >
    <span class="text-surface-500 dark:text-surface-400 block mb-8">
      Update movie information.
    </span>
    
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <!-- Name -->
      <div class="flex flex-col space-y-1">
        <label for="name" class="font-bold text-teal-600">Name</label>
        <input
          type="text"
          id="name"
          class="p-1 rounded-xl bg-white text-black"
          required
          v-model="formData.name"
        />
      </div>

      <!-- Description -->
      <div class="flex flex-col space-y-1">
        <label for="description" class="font-bold text-teal-600">Description</label>
        <textarea
          id="description"
          class="p-1 rounded-xl bg-white text-black"
          rows="3"
          v-model="formData.description"
        ></textarea>
      </div>

      <!-- Image -->
      <div class="flex flex-col space-y-1">
        <label for="image" class="font-bold text-teal-600">Image</label>
        <input
          required
          type="text"
          id="image"
          class="p-1 rounded-xl bg-white text-black"
          v-model="formData.image"
        />
      </div>

      <!-- Genres -->
      <div class="flex flex-col space-y-1">
        <label for="genres" class="font-bold text-teal-600">Genres</label>
        <select
          required
          id="genres"
          class="p-1 rounded-xl bg-white text-black"
          v-model="formData.genres"
        >
          <option value="" disabled>Select a genre</option>
          <option 
            v-for="genre in genreOptions" 
            :key="genre" 
            :value="genre"
          >
            {{ genre }}
          </option>
        </select>
      </div>

      <!-- Rating -->
      <div class="flex flex-col space-y-1">
        <label for="rating" class="font-bold text-teal-600">Rating</label>
        <input
          type="number"
          id="rating"
          class="p-1 rounded-xl bg-white text-black"
          min="0"
          max="10"
          step="0.1"
          v-model="formData.rating"
        />
      </div>

      <!-- In Theaters -->
      <div class="flex items-center space-x-2">
        <input
          type="checkbox"
          id="inTheaters"
          class="rounded"
          v-model="formData.inTheaters"
        />
        <label for="inTheaters" class="font-bold text-teal-600">In Theaters</label>
      </div>

      <!-- Buttons -->
      <div class="flex justify-end gap-2 mt-4">
        <Button
          type="button"
          label="Cancel"
          severity="secondary"
          @click="visible = false"
        />
        <Button 
          type="submit" 
          :label="isSubmitting ? 'Submitting...' : 'Submit' "
          :disabled="isSubmitting"
        />
      </div>
    </form>
  </Dialog>
</template>