import { moviesApi } from "@/core/api/movie-api";
import { Movie, MovieDBMoviesResponse } from "@/infraestructure/interfaces";
import { MovieMapper } from "@/infraestructure/mappers/movie.mapper";

export const nowPlayingAction = async (page: number = 1): Promise<Movie[]> => {
  try {
    const { data } = await moviesApi.get<MovieDBMoviesResponse>("/movie/now_playing", {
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
    console.error("Error fetching now playing movies:", error);
    throw new Error("No se pudieron obtener las peliculas.");
  }
};
