// import axios from "axios";

// //conexion a la api de movie
// export const moviesApi = axios.create({
//   baseURL: process.env.EXPO_PUBLIC_MOVIE_API_URL,

// params:{
//     language: 'es-ES',
//     api_key: process.env.EXPO_PUBLIC_MOVIE_API_KEY
//   }
// });

// src/core/api/movie-api.ts
// src/core/api/movie-api.ts
import axios from "axios";

// ¡Accede a las variables directamente!
const API_URL = process.env.EXPO_PUBLIC_MOVIE_API_URL!;
const API_KEY = process.env.EXPO_PUBLIC_MOVIE_API_KEY!;

const movieApi = axios.create({
  baseURL: API_URL,
  params: {
    api_key: API_KEY,
    language: "es-ES",
  },
});

export { movieApi as moviesApi };

// src/core/api/movie-api.ts
// import axios from "axios";

// const movieApi = axios.create({
//   baseURL: "https://api.themoviedb.org/3",
//   params: {
//     api_key: "b2840c610731e6ef2448d228edc63231", // ✅ PONLA DIRECTAMENTE
//     language: "es-ES",
//   },
// });

// export { movieApi as moviesApi };
