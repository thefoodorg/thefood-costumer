import {
  View,
  Text,
  FlatList,
  ImageBackground,
  Image,
  TouchableOpacity,
} from "react-native";
import Heart from "@assets/icon/heart-outline.png";

import { useNavigation, useTheme } from "@react-navigation/native";
import { Navigation } from "src/types/RootStackParamList";
import { AppRoutes } from "@constantes/routes";
import { isNew } from "src/util/isNew";
import { Star } from "lucide-react-native";

const VendorCard = ({ item }: { item: any }) => {
  const navigation = useNavigation<Navigation>();
  const { colors } = useTheme();

  return (
    <View style={{ opacity: item.is_open ? 1 : 0.5 }}>
      <TouchableOpacity
        onPress={() =>
          navigation.navigate(AppRoutes.VENDOR_DETAIL, { id: item.id })
        }
        activeOpacity={0.7}
        key={item.id}
        className="w-full h-[160px] bg-[#fff] rounded-[20px] mb-2 overflow-hidden"
      >
        <ImageBackground
          source={{ uri: item.banner_url }}
          className="w-full h-[72%]"
        >
          <View
            className={`w-full h-[100%] bg-[#00000063]  flex-row justify-start items-end ps-[19px]`}
          >
            <View className="absolute top-3 ps-[10px] left-2 flex-row items-center justify-between w-full">
              {isNew(item.createdAt) && (
                <View className="bg-[#fff]  px-2 py-1 rounded-[100px]">
                  <Text
                    style={{ color: colors.primary }}
                    className="font-semibold"
                  >
                    Novo
                  </Text>
                </View>
              )}
              <Image
                source={Heart}
                style={{ tintColor: "#fff" }}
                className="w-[29px] h-[29px]"
              />
            </View>
            <View className="flex-row items-center">
              <Image
                source={{ uri: item.logo_url }}
                className="w-[55px] h-[55px] rounded-[100px] border-[2px] border-[#fff]  mb-[10px]"
              />
              <View className="ms-[10px] mb-[10px] w-[78%]">
                <Text className="text-[#fff] font-[openSans-semiBold] text-[20px] ">
                  {item.name}
                </Text>
                <Text
                  numberOfLines={1}
                  ellipsizeMode="tail"
                  className="text-[#fff]"
                >
                  {item.description}
                </Text>
              </View>
            </View>
          </View>
        </ImageBackground>
        <View className="px-5 py-1 mt-2">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center flex-1">
              <Star size={17} color="#FFD700" fill="#FFD700" />
              <Text className="font-medium ml-1">{item.rating || 0}</Text>
              <Text className=" text-gray-500 ml-1">
                ({item.reviewCount || 0})
              </Text>
              <Text className=" text-gray-500 ml-2">
                • {item.cuisine || "Brasileiro"}
              </Text>
            </View>
            <View className="flex-row items-center">
              <Text className=" text-gray-600">
                {item.delivery_time || "45-55"} min
              </Text>
              <Text className=" text-gray-500 mx-1">•</Text>
              <Text
                className={`font-medium ${!(item.delivery_fee && typeof item.delivery_fee === "number" && item.delivery_fee > 0) ? "text-green-600" : ""}`}
              >
                {item.delivery_fee &&
                typeof item.delivery_fee === "number" &&
                item.delivery_fee > 0
                  ? `R$ ${item.delivery_fee.toFixed(2).replace(".", ",")}`
                  : "Grátis"}
              </Text>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default VendorCard;
