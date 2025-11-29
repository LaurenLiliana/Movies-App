import { popularMovies, topRatedMovies } from "@/core/actions/movies";
import { upcomingMoviesAction } from "@/core/actions/movies/upcoming.action";
import { Movie } from "@/infraestructure/interfaces";
import { QueryFunctionContext, useInfiniteQuery } from "@tanstack/react-query";

type MovieCategory = "popular" | "top_rated" | "upcoming";

const fetchMovies = async (category: MovieCategory, page: number): Promise<Movie[]> => {
  switch (category) {
    case "popular":
      return popularMovies(page);
    case "top_rated":
      return topRatedMovies(page);
    case "upcoming":
      return upcomingMoviesAction(page);
    default:
      throw new Error("Categoría desconocida");
  }
};

export const useInfiniteMovies = (category: MovieCategory) => {
  return useInfiniteQuery<Movie[], Error>({
    queryKey: ["movies", category],
    queryFn: (context: QueryFunctionContext) => {
      // React Query v4 pasa pageParam como unknown, debemos forzarlo a number
      const page = typeof context.pageParam === "number" ? context.pageParam : 1;
      return fetchMovies(category, page);
    },
    getNextPageParam: (lastPage, allPages) => {
      if (!lastPage || lastPage.length === 0) return undefined;
      return allPages.length + 1;
    },
    initialPageParam: 1,
    staleTime: 1000 * 60 * 60 * 24,
  });
};


