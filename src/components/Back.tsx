import { useTheme } from "@react-navigation/native";
import { Image, TouchableOpacity } from "react-native";

type IBackComponent = {
  onPress: () => void;
};

const BackComponent = ({ onPress }: IBackComponent) => {
  const { colors } = useTheme();

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={{
        backgroundColor: colors.card,
        boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.11)",
      }}
      className="w-[45px] h-[45px] bg-[#f6f6f6] rounded-[100%] flex justify-center items-center"
    >
      <Image
        source={require("@assets/icon/chevron-left.png")}
        className="w-[24px] h-[24px] me-[3px]"
      />
    </TouchableOpacity>
  );
};

export default BackComponent;
