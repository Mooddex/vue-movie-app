import type { Movie } from "@/types/movies";
import { ref, computed } from "vue";

export function useData() {
  const api = import.meta.env.VITE_BASE_API || "";
  
  const movies = ref<Movie[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  const getMovies = async () => {
    isLoading.value = true;
    error.value = null;
    try {
      const res = await fetch(api);
      if (!res.ok) throw new Error("Failed to fetch movies");
      movies.value = await res.json();
    } catch (err: any) {
      error.value = err.message;
    } finally {
      isLoading.value = false;
    }
  };

  const addMovie = async (newMovie: Omit<Movie, "id">) => {
    try {
      const res = await fetch(api, {
        method: "POST",
        headers: { "Content-Type": "application/json" }, 
        body: JSON.stringify(newMovie),
      });
      const savedMovie = await res.json();
      movies.value.push(savedMovie);
    } catch (err) {
      console.error("Error adding movie:", err);
    }
  };
  const editMovie = async (movie: Movie) => {
    try {
      const res = await fetch(`${api}/${movie.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(movie),
      });
      const updatedMovie = await res.json();
      
      const index = movies.value.findIndex((m) => m.id === movie.id);
      if (index !== -1) {
        movies.value[index] = updatedMovie;
      }
    } catch (err) {
      console.error(err);
    }
  };
  const deleteMovie = async (movie: Movie) => {
    try {
      const res = await fetch(`${api}/${movie.id}`, 
        { method: "DELETE" });
      if (!res.ok) throw new Error("Delete failed");
      movies.value = movies.value.filter((m) => m.id !== movie.id);
    } catch (err) {
      console.error(err);
    }
  };

  

  const isEmpty = computed(() => movies.value.length === 0);

  return {
    movies,
    isLoading,
    error,
    isEmpty,
    getMovies,
    addMovie,
    deleteMovie,
    editMovie,
  };
}
