// import { moviesApi } from "@/core/api/movie-api";
// import { MovieMapper } from "@/infraestructure/mappers/movie.mapper";
// import { useQuery } from "@tanstack/react-query";
// import { useLocalSearchParams } from "expo-router";
// import { ActivityIndicator, Image, ScrollView, Text, View } from "react-native";

// const FALLBACK_BACKDROP = "https://via.placeholder.com/1280x720?text=Sin+Fondo";

// export default function MovieScreen() {
//   const { id } = useLocalSearchParams<{ id: string }>();

//   const { data: movie, isLoading, error } = useQuery({
//     queryKey: ["movie", id],
//     queryFn: async () => {
//       if (!id) return null;
//       const { data } = await moviesApi.get(`/movie/${id}`, {
//         params: { api_key: process.env.EXPO_PUBLIC_MOVIE_API_KEY!, language: "es-ES" },
//       });
//       return MovieMapper.fromtheMovieDbToMovie(data);
//     },
//     enabled: !!id,
//   });

//   if (isLoading)
//     return (
//       <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
//         <ActivityIndicator size="large" color="purple" />
//       </View>
//     );

//   if (!movie || error)
//     return (
//       <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
//         <Text>Error al cargar la película</Text>
//       </View>
//     );

//   return (
//     <ScrollView style={{ flex: 1, backgroundColor: "white" }}>
//       <Image
//         source={{ uri: movie.backdrop ?? FALLBACK_BACKDROP }}
//         style={{ width: "100%", height: 220 }}
//         resizeMode="cover"
//       />
//       <View style={{ padding: 16 }}>
//         <Text style={{ fontSize: 24, fontWeight: "bold", marginBottom: 8 }}>
//           {movie.title ?? "Título no disponible"}
//         </Text>
//         <Text> {movie.rating?.toFixed(1) ?? "-"}</Text>
//         <Text>Fecha de estreno: {movie.release ?? "-"}</Text>
//         <Text>{movie.description ?? "Sin descripción disponible"}</Text>
//       </View>
//     </ScrollView>
//   );
// }

import { moviesApi } from "@/core/api/movie-api";
import { MovieMapper } from "@/infraestructure/mappers/movie.mapper";
import { useQuery } from "@tanstack/react-query";
import { useLocalSearchParams } from "expo-router";
import React from "react";
import { ActivityIndicator, Image, ScrollView, Text, View } from "react-native";

const fetchMovieDetails = async (id: string) => {
  const API_KEY = process.env.EXPO_PUBLIC_MOVIE_API_KEY!;
  const { data } = await moviesApi.get(`/movie/${id}`, {
    params: { api_key: API_KEY, language: "es-ES" },
  });
  return MovieMapper.fromtheMovieDbToMovie(data);
};

const MovieDetailsScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();

  const { data: movie, isLoading, error } = useQuery({
    queryKey: ["movie", id],
    queryFn: () => fetchMovieDetails(id!),
    enabled: !!id,
  });

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="purple" />
      </View>
    );
  }

  if (error || !movie) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <Text className="text-red-500 text-lg">Error al cargar la película</Text>
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-white">
      <Image source={{ uri: movie.backdrop }} className="w-full h-64" resizeMode="cover" />
      <View className="p-4">
        <Text className="text-2xl font-bold mb-2">{movie.title}</Text>
        <Text className="text-gray-500 mb-2">{movie.rating.toFixed(1)}</Text>
        <Text className="text-gray-700 mb-4">Fecha de lanzamiento: {movie.release}</Text>
        <Text className="text-base text-gray-800 leading-relaxed">{movie.description || "Sin descripción disponible."}</Text>
      </View>
    </ScrollView>
  );
};

export default MovieDetailsScreen;
