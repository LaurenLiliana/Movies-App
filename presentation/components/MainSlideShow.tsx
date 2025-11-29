// import { Movie } from "@/infraestructure/interfaces";
// import React, { useRef } from "react";
// import { StyleSheet, useWindowDimensions, View } from "react-native";
// import Carousel, { ICarouselInstance } from "react-native-reanimated-carousel";
// import MoviesPoster from "./movies/MoviesPoster";

// interface Props {
//   movies: Movie[] | undefined;
// }

// export const MainSlideShow = ({ movies = [] }: Props) => {
//   const ref = useRef<ICarouselInstance>(null);
//   const width = useWindowDimensions().width;

//   return (
//     <View style={styles.container}>
//       <Carousel
//         data={movies}
//         renderItem={({ item }) => (
//           <MoviesPoster
//             id={item.id}
//             poster={item.poster}
//             smallPoster={false}
//           />
//         )}
//         ref={ref}
//         width={width * 0.7} // ajusta a tu gusto
//         height={250}
//         style={{ justifyContent: "center", alignItems: "center" }}
//         mode="parallax"
//         modeConfig={{
//           parallaxScrollingScale: 0.9,
//           parallaxScrollingOffset: 40,
//         }}
//         defaultIndex={0}
//       />
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     height: 250,
//     width: '100%',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
// });

import { Movie } from "@/infraestructure/interfaces";
import React, { useRef } from "react";
import { StyleSheet, useWindowDimensions, View } from "react-native";
import Carousel, { ICarouselInstance } from "react-native-reanimated-carousel";
import MoviesPoster from "./movies/MoviesPoster";

interface Props {
  movies: Movie[] | undefined;
}

export const MainSlideShow = ({ movies = [] }: Props) => {
  const ref = useRef<ICarouselInstance>(null);
  const width = useWindowDimensions().width;

  // Tamaño de cada poster para que coincida con las listas horizontales
  const posterWidth = 150;
  const posterHeight = 220;
  const spacing = 4; // Espacio entre posters

  return (
    <View style={styles.container}>
      <Carousel
        data={movies}
        renderItem={({ item }) => (
          <MoviesPoster
            id={item.id}
            poster={item.poster}
            smallPoster={false}
          />
        )}
        ref={ref}
        width={posterWidth + spacing} // ancho del item + spacing
        height={posterHeight}
        style={{ justifyContent: "center", alignItems: "center" }}
        mode="parallax"
        modeConfig={{
          parallaxScrollingScale: 1, // sin escalar
          parallaxScrollingOffset: 0, // sin offset extra
        }}
        defaultIndex={0}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 250,
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
