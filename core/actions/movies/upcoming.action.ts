import { moviesApi } from "@/core/api/movie-api";
import { Movie, MovieDBMoviesResponse } from "@/infraestructure/interfaces";
import { MovieMapper } from "@/infraestructure/mappers/movie.mapper";

export const upcomingMoviesAction = async (page: number = 1): Promise<Movie[]> => {
  try {
    const { data } = await moviesApi.get<MovieDBMoviesResponse>("/movie/upcoming", { 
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
    console.error("Error fetching upcoming movies:", error);
    throw new Error("No se pudo obtener las peliculas.");
  }
};
