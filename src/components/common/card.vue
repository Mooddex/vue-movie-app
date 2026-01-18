<script setup>
import NotoV1Pen from "~icons/noto-v1/pen";
import StreamlinePlumpColorRecycleBin2 from "~icons/streamline-plump-color/recycle-bin-2";
import StarRating from "vue-star-rating";
</script>
<template>
  <div class="rounded-2xl max-w-full flex flex-col">
    <img src="https://placewaifu.com/image/500" alt="Movie Image" />
    <div class="bg-white p-3 flex-1">
      <div class="grid ">
        <h1 class="text-2xl">Movie Name</h1>
        <span class="bg-cyan-600 p-2 w-fit rounded-full ">Genres</span>
         <p class="max-w-90 text-wrap ">
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nam nemo
        sequi, doloribus inventore ducimus est, eveniet optio dolores esse
    
      </p>
      </div>
     
      <div class="flex justify-between items-center flex-2">
        <div class="flex items-center">
          <h2>Rating (4/5)</h2>
          <star-rating
            v-model:rating="rating"
            :increment="0.5"
            :star-size="30"
          ></star-rating>
        </div>
        <div class="space-x-2">
          <button class="bg-gray-300 p-2 rounded-2xl">
            <NotoV1Pen />
          </button>
          <button class="bg-gray-300 p-2 rounded-2xl">
            <StreamlinePlumpColorRecycleBin2 />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
