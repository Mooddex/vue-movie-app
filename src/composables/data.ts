import type { Movie } from "@/types/movies";
import { supabase } from "@/utils/supbase";
import { ref } from "vue";

const movies = ref<Movie[]>([]);
const isLoading = ref(false);

export function useData() {
  const getMovies = async () => {
    isLoading.value = true;
    try {
      const { data } = await supabase.from("movies").select();
      movies.value = data || [];
      isLoading.value = false;
      console.log(movies.value)
    } catch (error) {console.log(error)};
  };
  
  
  
  
  
  const isEmbty = movies.value.length === 0;
  
  return {
    movies,
    getMovies,
    isEmbty,
    isLoading,
  };
}
