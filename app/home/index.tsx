// import { MainSlideShow } from "@/presentation/components";
// import MovieHorizontalList from "@/presentation/components/MovieHorizontalList";
// import { useMovies } from "@/presentation/hooks";
// import React from "react";
// import { ActivityIndicator, ScrollView, Text, View } from "react-native";
// import { useSafeAreaInsets } from "react-native-safe-area-context";

// const HomeScreen = () => {
//   const { nowPlayingQuery, popularQuery, topRatedQuery, upcomingQuery } = useMovies();
//   const safeArea = useSafeAreaInsets();

//   if (nowPlayingQuery.isLoading) {
//     return (
//       <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
//         <ActivityIndicator color="purple" size="large" />
//       </View>
//     );
//   }

//   if (nowPlayingQuery.error) {
//     return (
//       <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
//         <Text>Error al cargar las películas.</Text>
//       </View>
//     );
//   }

//   return (
//     <ScrollView
//       className="bg-white"
//       contentContainerStyle={{ paddingTop: safeArea.top + 8, paddingBottom: 24 }}
//       showsVerticalScrollIndicator={false}
//     >
//       <Text className="text-3xl font-bold px-4 mb-4">Movies APP</Text>

//       <MainSlideShow movies={nowPlayingQuery.data ?? []} />

//       <MovieHorizontalList title="Películas Populares" query={popularQuery} />
//       <MovieHorizontalList title="Mejor Calificadas" query={topRatedQuery} />
//       <MovieHorizontalList title="Próximamente" query={upcomingQuery} />
//     </ScrollView>
//   );
// };

// export default HomeScreen;
import { popularMovies, topRatedMovies } from "@/core/actions/movies";
import { upcomingMoviesAction } from "@/core/actions/movies/upcoming.action";
import { MainSlideShow } from "@/presentation/components";
import MovieHorizontalListInfinite from "@/presentation/components/MovieHorizontalInfinite";

import { useMovies } from "@/presentation/hooks";
import React from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const HomeScreen = () => {
  const { nowPlayingQuery } = useMovies(); // solo para el slideshow
  const safeArea = useSafeAreaInsets();

  if (nowPlayingQuery.isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="purple" />
      </View>
    );
  }

  if (nowPlayingQuery.error) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Error al cargar las películas.</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={{ backgroundColor: "white" }}
      contentContainerStyle={{ paddingTop: safeArea.top + 8, paddingBottom: 24 }}
      showsVerticalScrollIndicator={false}
    >
      <Text style={{ fontSize: 28, fontWeight: "bold", marginHorizontal: 16, marginBottom: 16 }}>
        Movies APP
      </Text>

      <MainSlideShow movies={nowPlayingQuery.data ?? []} />

      <MovieHorizontalListInfinite
        title="Películas Populares"
        fetchPage={popularMovies} // ✅ pasar la action directamente
      />
      <MovieHorizontalListInfinite
        title="Mejor Calificadas"
        fetchPage={topRatedMovies} // ✅ pasar la action directamente
      />
      <MovieHorizontalListInfinite
        title="Próximamente"
        fetchPage={upcomingMoviesAction} // ✅ pasar la action directamente
      />
    </ScrollView>
  );
};

export default HomeScreen;
