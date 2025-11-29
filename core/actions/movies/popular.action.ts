// import { moviesApi } from "@/core/api/movie-api";
// import { Movie, MovieDBMoviesResponse } from "@/infraestructure/interfaces";
// import { MovieMapper } from "@/infraestructure/mappers/movie.mapper";

// export const popularMovies = async () : Promise<Movie[]> =>
// {
//     try{
//         const { data } = await moviesApi.get<MovieDBMoviesResponse>('/movie/popular');
        
//         const movies = data.results.map(movieDbMovie => MovieMapper.fromtheMovieDbToMovie(movieDbMovie))
        
//         return movies;
//     }catch(error)
//     {
        
//         throw 'Nose pido obtener las peliculas'
//     }
// };



// import { moviesApi } from "@/core/api/movie-api";
// import { Movie, MovieDBMoviesResponse } from "@/infraestructure/interfaces";
// import { MovieMapper } from "@/infraestructure/mappers/movie.mapper";

// export const popularMovies = async (page: number = 1): Promise<Movie[]> => {
//   try {
//     // ✅ Usa "params", no concatenes en la URL
//     const { data } = await moviesApi.get<MovieDBMoviesResponse>("/movie/popular", {
//       params: { page },
//     });
//     return data.results.map(movieDbMovie =>
//       MovieMapper.fromtheMovieDbToMovie(movieDbMovie)
//     );
//   } catch (error) {
//     console.error("Error fetching popular movies:", error);
//     throw new Error("No se pudieron obtener las películas populares.");
//   }
// };

import { moviesApi } from "@/core/api/movie-api";
import { Movie, MovieDBMoviesResponse } from "@/infraestructure/interfaces";
import { MovieMapper } from "@/infraestructure/mappers/movie.mapper";

export const popularMovies = async (page: number = 1): Promise<Movie[]> => {
  try {
    const { data } = await moviesApi.get<MovieDBMoviesResponse>("/movie/popular", {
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
    console.error("Error fetching popular movies:", error);
    throw new Error("No se pudieron obtener las películas populares.");
  }
};
