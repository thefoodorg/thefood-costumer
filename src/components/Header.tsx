import { View, Image, Text } from "react-native";
import AnimatedButton from "./AnimatedButton";
import { useNavigation } from "@react-navigation/native";

import Chevron from "../../assets/icon/chevron-left.png";
import Shared from "../../assets/icon/share.png";
import DotsHorizontal from "../../assets/icon/dots-horizontal.png";
import { Navigation } from "src/types/RootStackParamList";
import React from "react";

interface Props {
  title: string;
  onPress?: () => void;
  noBack?: boolean;
  options?: "Shared" | "Options";
  colorBack?: string;
  content?: React.ReactNode;
}

const HeaderComponent: React.FC<Props> = ({
  title,
  onPress,
  options,
  content,
  colorBack,
  noBack = true,
}) => {
  const navigation = useNavigation<Navigation>();

  return (
    <View className="w-full flex justify-between items-center flex-row">
      {!noBack && noBack == false && (
        <React.Fragment>
          <AnimatedButton onPress={() => navigation.goBack()}>
            <View
              style={{ backgroundColor: colorBack }}
              className="w-[45px] border border-[#EDEDED] h-[45px] bg-[#f6f6f6] rounded-[100%] flex justify-center items-center"
            >
              <Image source={Chevron} className="w-[22px] h-[22px] me-[3px]" />
            </View>
          </AnimatedButton>

          <View className="absolute h-full w-full flex justify-center items-center">
            <Text className="font-semibold text-[15px]">{title}</Text>
          </View>
        </React.Fragment>
      )}
      {noBack && (
        <View className="h-[45px] w-full flex justify-center items-center">
          <Text className="font-semibold text-[15px]">{title}</Text>
        </View>
      )}
      {options && (
        <AnimatedButton onPress={onPress}>
          <View className="w-[45px] border border-[#EDEDED] h-[45px] bg-[#f6f6f6] rounded-[100%] flex justify-center items-center">
            <Image
              source={options === "Shared" ? Shared : DotsHorizontal}
              className="w-[22px] h-[22px] me-[3px]"
            />
          </View>
        </AnimatedButton>
      )}
      {!options && content && (
        <AnimatedButton onPress={onPress}>{content}</AnimatedButton>
      )}
    </View>
  );
};

export default HeaderComponent;
