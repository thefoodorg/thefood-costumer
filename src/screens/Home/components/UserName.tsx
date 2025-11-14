import { Text, View } from "react-native";

const UserName = () => {
  return (
    <View className="mt-[17px] mb-[17px]">
      <Text className="font-[sen-regular] text-[20px] text-[#000000]">
        Olá Pedro, <Text className="font-[sen-bold]">boa tarde!!</Text>
      </Text>
    </View>
  );
};
export default UserName;
