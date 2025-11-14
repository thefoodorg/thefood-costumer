import AnimatedButton from "@components/AnimatedButton";
import { useTheme } from "@react-navigation/native";
import { View, Image, Text } from "react-native";

interface Props {
  marginTop?: number;
}

const ButtonAddCard: React.FC<Props> = ({ marginTop }) => {
  const { colors } = useTheme();

  return (
    <View style={{ marginTop: marginTop }}>
      <AnimatedButton>
        <View className="border-2 rounded-[8px] border-[#ddd] h-[62px] flex justify-center items-center flex-row">
          <Text style={{ color: colors.primary }} className="font-medium">
            Adicionar Cartão
          </Text>
          <Image
            source={require("@assets/icon/plus-2.png")}
            style={{
              tintColor: colors.primary,
              resizeMode: "contain",
              width: 30,
              height: 30,
            }}
          />
        </View>
      </AnimatedButton>
    </View>
  );
};

export default ButtonAddCard;
