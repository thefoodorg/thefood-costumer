import React, { useState } from "react";
import { View, Text, Image, TouchableOpacity, Dimensions } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";

const { width, height } = Dimensions.get("window");

const slides = [
  {
    id: "1",
    title: "Encontre os melhores restaurantes",
    image: require("@assets/icon.png"),
  },
  {
    id: "2",
    title: "Peça rápido e receba em casa",
    image: require("@assets/icon.png"),
  },
  {
    id: "3",
    title: "Pagamentos seguros e variados",
    image: require("@assets/icon.png"),
  },
];

const OnboardingScreen = ({ navigation }: any) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      navigation.replace("Login");
    }
  };

  return (
    <View className="flex-1 bg-white">
      <View className="flex-1 justify-center items-center">
        <Animated.View
          key={slides[currentSlide].id}
          entering={FadeIn.duration(500)}
          exiting={FadeOut.duration(500)}
          className="justify-center items-center"
        >
          <Image
            source={slides[currentSlide].image}
            className="w-64 h-64"
            resizeMode="contain"
          />
          <Text className="text-xl font-bold text-center my-4 px-4">
            {slides[currentSlide].title}
          </Text>
        </Animated.View>

        <View className="flex-row space-x-2 my-4">
          {slides.map((_, index) => (
            <View
              key={index}
              className={`w-3 h-3 rounded-full ${
                index === currentSlide ? "bg-blue-500" : "bg-gray-300"
              }`}
            />
          ))}
        </View>
      </View>

      <View className="absolute bottom-10 w-full items-center px-4">
        <TouchableOpacity
          onPress={handleNext}
          className="bg-blue-500 w-full py-4 rounded-full items-center"
        >
          <Text className="text-white font-bold text-lg">
            {currentSlide === slides.length - 1 ? "Começar" : "Próximo"}
          </Text>
        </TouchableOpacity>

        {currentSlide < slides.length - 1 && (
          <TouchableOpacity
            onPress={() => navigation.replace("Login")}
            className="mt-4"
          >
            <Text className="text-blue-500 text-center">Pular</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

export default OnboardingScreen;
