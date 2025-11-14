import { View, Text, Image } from "react-native";
import AntDesign from "@expo/vector-icons/AntDesign";
import AnimatedButton from "@components/AnimatedButton";

const ShowSelectedCard = () => {
  return (
    <AnimatedButton>
      <View className=" ps-6 pe-6 p-4 bg-[#F4F5F7] rounded-[8px] h-[82px] mt-[20px] flex justify-between flex-row items-center">
        <View>
          <Text className="font-[sen-bold] text-[17px] text-[#32343E]">
            Master Card
          </Text>
          <View className="flex flex-row justify-start items-center gap-2 mt-[1px]">
            <Image
              source={require("@assets/card/visa.png")}
              style={{ resizeMode: "contain" }}
              className="w-[30px] h-[30px]"
            />
            <View>
              <Text>
                ************* <Text>436</Text>{" "}
              </Text>
            </View>
          </View>
        </View>
        <AntDesign name="caretdown" size={13} color="black" />
      </View>
    </AnimatedButton>
  );
};

export default ShowSelectedCard;
