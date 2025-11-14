import { useEffect, useState } from "react";
import {
  Image,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  interpolate,
} from "react-native-reanimated";

type CarouselItem = { image: string } | { key: string };

const CustomImageCarousal = ({ data }: { data: Array<{ image: string }> }) => {
  const { width } = useWindowDimensions();
  const SIZE = width * 0.84;
  const SPACE = (width - SIZE) / 5.3;
  const x = useSharedValue(0);
  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      x.value = event.contentOffset.x;
    },
  });

  const [newData, setNewData] = useState<CarouselItem[]>([
    { key: "spacer-left" },
    ...data,
    { key: "spacer-right" },
  ]);

  return (
    <Animated.ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      bounces={false}
      scrollEventThrottle={16}
      snapToInterval={SIZE}
      decelerationRate="fast"
      onScroll={onScroll}
    >
      {newData.map((item, index) => {
        const styles = useAnimatedStyle(() => {
          const scale = interpolate(
            x.value,
            [(index - 2) * SIZE, (index - 1) * SIZE, index * SIZE],
            [0.85, 1, 0.85]
          );
          return {
            transform: [{ scale }],
          };
        });

        if ("key" in item) {
          return <View style={{ width: SPACE }} key={item.key} />;
        }

        return (
          <View style={{ width: SIZE }} key={index}>
            <Animated.View style={[style.imageContainer, styles]}>
              <Image 
              source={{ uri: item.image || 'https://via.placeholder.com/300x200?text=Sem+Imagem' }} 
              style={style.image} 
            />
            </Animated.View>
          </View>
        );
      })}
    </Animated.ScrollView>
  );
};

const ImageCarousel = (dataa: { images?: string[] }) => {
  const data = (dataa.images || []).map((item, index) => {
    return { image: item };
  });

  return (
    <SafeAreaView style={style.container}>
      <CustomImageCarousal data={data} />
    </SafeAreaView>
  );
};

const style = StyleSheet.create({
  container: {
    flex: 1,
  },
  imageContainer: {
    borderRadius: 25,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
});

export default ImageCarousel;
