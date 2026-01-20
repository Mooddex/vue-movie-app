<script setup>
import { ref } from 'vue'; // Add this import
import Dialog from 'primevue/dialog';
import Button from 'primevue/button'; // Add this import

const visible = ref(false);

const handleSubmit = () =>{
    console.log('submitted');
};
</script>

<template>
    <Button @click="visible = true" label="ADD New Movies">
    </Button>
    <Dialog v-model:visible="visible" modal header="Edit Profile" :style="{ width: '25rem' }">
        <span class="text-surface-500 dark:text-surface-400 block mb-8">Update your information.</span>
        <form v-on:submit.prevent="handleSubmit">
      <div class="w-full ">
        <div class="flex flex-col space-y-1">
          <label for="name" class="font-bold text-teal-600">Name</label>
          <input type="text" id="name" class="p-1 rounded-xl bg-white text-black" required />
        </div>
        <div class="flex flex-col space-y-1">
          <label for="name" class="font-bold text-teal-600">Description</label>
          <textarea type="text" id="description" class="p-1 rounded-xl bg-white text-black" />
        </div>
        <div class="flex flex-col space-y-1">
          <label for="name" class="font-bold text-teal-600">Image</label>
          <input required type="text" id="image" class="p-1 rounded-xl bg-white text-black" />
        </div>
        <div class="flex flex-col space-y-1">
          <label for="name" class="font-bold text-teal-600">Genres</label>
          <select required type="text" id="name" class="p-1 rounded-xl bg-white text-black" />
        </div>
        <div class="flex flex-col space-y-1">
          <label for="name" class="font-bold text-teal-600">Rate</label>
          <input type="text" id="name" class="p-1 rounded-xl bg-white text-black" />
        </div>
        <div class="flex items-center space-x-1">
          <label for="name" class="font-bold text-teal-600">In Theaters</label>
          <input type="checkbox" id="name" class="p-1 rounded-xl bg-white text-black" />
        </div>
        <div class="flex justify-end gap-2">
            <Button type="button" label="Cancel" severity="secondary" @click="visible = false"></Button>
            <Button type="button" label="ADD" @click="visible = false"></Button>
        </div>
      </div>
    </form>
      
    </Dialog>
</template>