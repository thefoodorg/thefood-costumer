import { useNavigation, useTheme } from "@react-navigation/native";
import { View, Image, Text } from "react-native";
import SearchIcon from "@assets/icon/search.png";
import AnimatedButton from "@components/AnimatedButton";
import { Navigation } from "src/types/RootStackParamList";
import { AppRoutes } from "@constantes/routes";

const Search = () => {
  const { colors, dark } = useTheme();
  const navigation = useNavigation<Navigation>();

  return (
    <AnimatedButton onPress={() => navigation.navigate(AppRoutes.FINDER)}>
      <View
        style={{ backgroundColor: dark ? "#1E1E1E" : "#fff" }}
        className="h-[62px] rounded-[10px] justify-start ps-[10px] flex-row items-center gap-2"
      >
        <Image
          source={SearchIcon}
          className="w-[22px] h-[22px]"
          style={{ tintColor: "#A0A5BA" }}
        />
        <Text className="text-[#A0A5BA]">Pesquisar pratos, restaurantes</Text>
      </View>
    </AnimatedButton>
  );
};

export default Search;
