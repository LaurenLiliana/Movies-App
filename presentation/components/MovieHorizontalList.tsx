import { Movie } from "@/infraestructure/interfaces";
import { UseQueryResult } from "@tanstack/react-query";
import React from "react";
import { FlatList, Text, View } from "react-native";
import MoviesPoster from "./movies/MoviesPoster";

interface Props {
  title: string;
  query: UseQueryResult<Movie[], Error>;
}

const MovieHorizontalList = ({ title, query }: Props) => {
  if (query.isLoading) return <Text>Cargando...</Text>;
  if (query.error) return <Text>Error al cargar películas.</Text>;

  const movies = query.data ?? [];

  return (
    <View className="mb-4">
      <Text className="text-xl font-bold px-4 mb-2">{title}</Text>
      <FlatList
        horizontal
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <MoviesPoster id={item.id} poster={item.poster} smallPoster />}
        showsHorizontalScrollIndicator={false}
      />
    </View>
  );
};

export default MovieHorizontalList;

// import { useInfiniteMovies } from "@/presentation/hooks/useInfiniteMovies";
// import React from "react";
// import { ActivityIndicator, FlatList, Text, View } from "react-native";
// import MoviesPoster from "./movies/MoviesPoster";

// interface Props {
//   title: string;
//   category: "popular" | "top_rated" | "upcoming";
// }

// const MovieHorizontalList = ({ title, category }: Props) => {
//   const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, error } = useInfiniteMovies(category);

//   const movies = data?.pages.flat() ?? [];

//   if (isLoading) return <ActivityIndicator size="large" color="purple" />;
//   if (error) return <Text>Error al cargar películas.</Text>;

//   return (
//     <View className="mb-4">
//       <Text className="text-xl font-bold px-4 mb-2">{title}</Text>
//       <FlatList
//         horizontal
//         data={movies}
//         keyExtractor={(item) => item.id.toString()}
//         renderItem={({ item }) => <MoviesPoster id={item.id} poster={item.poster} smallPoster />}
//         showsHorizontalScrollIndicator={false}
//         onEndReached={() => {
//           if (hasNextPage) fetchNextPage();
//         }}
//         onEndReachedThreshold={0.5}
//         ListFooterComponent={isFetchingNextPage ? <ActivityIndicator /> : null}
//       />
//     </View>
//   );
// };

// export default MovieHorizontalList;
