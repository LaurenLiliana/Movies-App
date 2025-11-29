import { useRouter } from "expo-router";
import React from "react";
import { Image, Pressable } from "react-native";

interface Props {
  poster: string;
  id: number;
  smallPoster?: boolean;
}

const MoviesPoster = ({ id, poster, smallPoster = false }: Props) => {
  const router = useRouter();

  const handlePress = () => {
    router.push(`/movie/${id}`);
  };

  return (
    <Pressable onPress={handlePress} style={{ marginRight: 10 }}>
      <Image
        source={{ uri: poster }}
        style={{
          width: smallPoster ? 85 : 140,
          height: smallPoster ? 126 : 210,
          borderRadius: 12,
        }}
        resizeMode="cover"
      />
    </Pressable>
  );
};

export default MoviesPoster;

