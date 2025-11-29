import { nowPlayingAction, popularMovies, topRatedMovies, } from "@/core/actions/movies";
import { upcomingMoviesAction } from "@/core/actions/movies/upcoming.action";
import { Movie } from "@/infraestructure/interfaces";
import { useQuery } from "@tanstack/react-query";

export const useMovies = () => {
  const nowPlayingQuery = useQuery<Movie[], Error>({
    queryKey: ["movies", "now-playing"],
    queryFn: () => nowPlayingAction(1),
    staleTime: 1000 * 60 * 60 * 24,
  });

  const popularQuery = useQuery<Movie[], Error>({
    queryKey: ["movies", "popular"],
    queryFn: () => popularMovies(1),
    staleTime: 1000 * 60 * 60 * 24,
  });

  const topRatedQuery = useQuery<Movie[], Error>({
    queryKey: ["movies", "top-rated"],
    queryFn: () => topRatedMovies(1),
    staleTime: 1000 * 60 * 60 * 24,
  });

  const upcomingQuery = useQuery<Movie[], Error>({
    queryKey: ["movies", "upcoming"],
    queryFn: () => upcomingMoviesAction(1),
    staleTime: 1000 * 60 * 60 * 24,
  });

  return {
    nowPlayingQuery,
    popularQuery,
    topRatedQuery,
    upcomingQuery,
  };
};
