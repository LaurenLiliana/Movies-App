import { Movie, TheMovieDbItem } from "../interfaces";

const FALLBACK_POSTER = "https://via.placeholder.com/500x750?text=Sin+Portada";
const FALLBACK_BACKDROP = "https://via.placeholder.com/1280x720?text=Sin+Fondo";

export class MovieMapper {
  static fromtheMovieDbToMovie(movie: TheMovieDbItem): Movie {
    return {
      id: movie.id,
      title: movie.title,
      description: movie.overview,
      release: movie.release_date,
      rating: movie.vote_average,
      poster: movie.poster_path
        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
        : FALLBACK_POSTER,
      backdrop: movie.backdrop_path
        ? `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`
        : FALLBACK_BACKDROP,
    };
  }
}
