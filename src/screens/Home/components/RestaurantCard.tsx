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

const RestaurantCard = ({ item }: { item: any }) => {
  const navigation = useNavigation<Navigation>();
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      onPress={() =>
        navigation.navigate(AppRoutes.VENDOR_DETAIL, { id: item.id })
      }
      activeOpacity={0.7}
      style={{ opacity: item.is_open ? 1 : 0.5 }}
      key={item.id}
      className="w-full h-[190px] bg-[#fff] rounded-[20px] mb-2 overflow-hidden"
    >
      <ImageBackground
        source={{ uri: item.banner_url }}
        className="w-full h-[62%]"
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
      <View className="ps-[7px]">
        <Text className="font-[sen-regular] font-normal text-[14px] ps-[10px] pt-[5px]">
          ⭐ {item.rating || 0} | <Text>{item.cuisine || 'Brasileiro'}</Text> | <Text>R$ {(item.delivery_fee && typeof item.delivery_fee === 'number') ? item.delivery_fee.toFixed(2).replace('.', ',') : '0,00'}</Text> |
          {item.delivery_time || '45-55 min'}
        </Text>
        {item.is_open ? (
          <View className="flex-row items-center justify-start">
            <Text className="bg-[green] pe-[16px] ps-[16px] font-[sen-regular] ms-[9px] text-[10px] p-[8px] rounded-[100px] text-[#fff] mt-[5px]">
              Aberto
            </Text>
          </View>
        ) : (
          <View className="flex-row items-center justify-start">
            <Text className="bg-[red] pe-[16px] ps-[16px] font-[sen-regular] ms-[9px] text-[10px] p-[8px] rounded-[100px] text-[#fff] mt-[5px]">
              Fechado
            </Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
};

export default RestaurantCard;
