<script setup>
import { ref } from "vue";
import Dialog from "primevue/dialog";
import Button from "primevue/button";
import { useData } from "@/composables/data";
import { useToast } from "primevue/usetoast"; 

const toast = useToast();
const visible = ref(false);
const genreOptions = ['Drama', 'Action', 'Comedy', 'Horror', 'Sci-Fi', 'Romance', 'Thriller'];
const { addMovie } = useData();
const isSubmitting = ref(false);
// Form data for new movie
const formData = ref({
  name: '',
  description: '',
  image: '',
  genres: [],
  rating: 0,
  inTheaters: false
});

const resetForm = () => {
  formData.value = {
    name: '',
    description: '',
    image: '',
    genres: '',
    rating: 0,
    inTheaters: false
  };
};
// Removed onMounted - addMovie needs data as parameter
const handleSubmit = async () => {
  console.log("submitted", formData.value);
  if(isSubmitting.value)return;
  isSubmitting.value = true;
  try {
    // Pass formData to addMovie
    await addMovie(formData.value);
    
    // Show success toast
    toast.add({
      severity: "success",
      summary: "Success",
      detail: `${formData.value.name} added successfully`,
      life: 3000,
    });
    
    // Reset and close
    resetForm();
    visible.value = false;
  } catch (error) {
    console.log(error);
    toast.add({
      severity: 'error',
      summary: 'Error',
      detail: `Failed to add ${formData.value.name}`,
      life: 3000
    });
  }finally{isSubmitting.value = false}
};

</script>

<template>
  <Button @click="visible = true" label="ADD New Movie" />
  
  <Dialog
    v-model:visible="visible"
    modal
    header="Add New Movie"
    :style="{ width: '25rem' }"
  >
    <span class="text-surface-500 dark:text-surface-400 block mb-8">
      Create a new movie entry.
    </span>
    
    <form @submit.prevent="handleSubmit" class="space-y-4">
      <!-- Name -->
      <div class="flex flex-col space-y-1">
        <label for="name" class="font-bold text-teal-600">Name</label>
        <input
          type="text"
          id="name"
          class="p-2 rounded-xl bg-white text-black border border-gray-300"
          required
          v-model="formData.name"
          placeholder="Enter movie name"
        />
      </div>

      <!-- Description -->
      <div class="flex flex-col space-y-1">
        <label for="description" class="font-bold text-teal-600">Description</label>
        <textarea
          id="description"
          class="p-2 rounded-xl bg-white text-black border border-gray-300"
          rows="3"
          v-model="formData.description"
          placeholder="Enter movie description"
        ></textarea>
      </div>

      <!-- Image URL -->
      <div class="flex flex-col space-y-1">
        <label for="image" class="font-bold text-teal-600">Image URL</label>
        <input
          required
          type="url"
          id="image"
          class="p-2 rounded-xl bg-white text-black border border-gray-300"
          v-model="formData.image"
          placeholder="https://example.com/image.jpg"
        />
      </div>

      <!-- Genres -->
      <div class="flex flex-col space-y-1">
        <label for="genres" class="font-bold text-teal-600">Genre</label>
        <select
          required
          id="genres"
          class="p-2 rounded-xl bg-white text-black border border-gray-300"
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
          class="p-2 rounded-xl bg-white text-black border border-gray-300"
          min="0"
          max="10"
          step="0.1"
          v-model.number="formData.rating"
          placeholder="0.0 - 10.0"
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
          @click="visible = false; resetForm();"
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