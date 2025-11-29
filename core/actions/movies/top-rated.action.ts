import { moviesApi } from "@/core/api/movie-api";
import { Movie, MovieDBMoviesResponse } from "@/infraestructure/interfaces";
import { MovieMapper } from "@/infraestructure/mappers/movie.mapper";

export const topRatedMovies = async (page: number = 1): Promise<Movie[]> => {
  try {
    const { data } = await moviesApi.get<MovieDBMoviesResponse>("/movie/top_rated", {
      params: {
        api_key: process.env.EXPO_PUBLIC_MOVIE_API_KEY!,
        language: "es-ES",
        page,
      },
    });

    return data.results.map(movieDbMovie =>
      MovieMapper.fromtheMovieDbToMovie(movieDbMovie)
    );
  } catch (error) {
    console.error("Error fetching top rated movies:", error);
    throw new Error("No se pudieron obtener las películas mejor calificadas.");
  }
};
