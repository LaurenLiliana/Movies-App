import { Movie } from "@/infraestructure/interfaces";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
import MoviesPoster from "./movies/MoviesPoster";

interface Props {
  title: string;
  fetchPage: (page: number) => Promise<Movie[]>; // función de tu action
}

const MovieHorizontalListInfinite = ({ title, fetchPage }: Props) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const loadMovies = async () => {
    if (loading || !hasMore) return;
    setLoading(true);
    try {
      const newMovies = await fetchPage(page);
      if (newMovies.length === 0) setHasMore(false);
      setMovies(prev => [...prev, ...newMovies]);
      setPage(prev => prev + 1);
    } catch (error) {
      console.error("Error cargando películas:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMovies(); // carga la primera página
  }, []);

  return (
    <View style={{ marginBottom: 16 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold", marginHorizontal: 16, marginBottom: 8 }}>
        {title}
      </Text>

      <FlatList
        horizontal
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <MoviesPoster id={item.id} poster={item.poster} smallPoster />}
        showsHorizontalScrollIndicator={false}
        onEndReached={loadMovies}
        onEndReachedThreshold={0.5}
        ListFooterComponent={loading ? <ActivityIndicator size="small" color="purple" /> : null}
      />
    </View>
  );
};

export default MovieHorizontalListInfinite;

