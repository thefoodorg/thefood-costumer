import { OrderItem } from "@models/order-item.model";
import { FC } from "react";
import { View, Text, Image } from "react-native";

interface Prop {
  item: OrderItem;
}

const CardOrder: FC<Prop> = ({ item }) => {
  return (
    <View className="bg-[#fff] p-3 ps-4 rounded-[20px] flex flex-row mb-2 gap-3">
      <View className="flex justify-center items-center">
        <Image
          source={{ uri: item.image }}
          className="w-[75px] rounded-[10px]  h-[75px]"
        />
      </View>
      <View className="flex justify-between">
        <View>
          <Text className="text-[17px]">{item.name}</Text>
          <View>
            {item.complement &&
              item.complement.map((complement, index) => {
                return (
                  <Text
                    key={index}
                    className="text-[grey] text-[14px]"
                  >{`- ${complement.name}`}</Text>
                );
              })}
          </View>
        </View>
        <View className="mt-2 w-[85%] flex flex-row justify-between items-center">
          <Text className="text-[19px] font-bold">{`R$ ${item.unit_price.toFixed(2).replace(".", ",")}`}</Text>
          <View className="flex flex-row gap-2 items-center">
            <View className="border border-[#ddd] rounded-[100px] w-[29px] h-[29px] flex justify-center items-center">
              <Text>+</Text>
            </View>
            <Text className="font-[inter-semibold] text-[16px] text-center">
              1
            </Text>
            <View className="border border-[#ddd] rounded-[100px] w-[29px] h-[29px] flex justify-center items-center">
              <Text>-</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

// const CardOrder: FC<Prop> = ({ item }) => {
//   return (
//     <View className="flex flex-row justify-between items-start mb-7">
//       <View className="flex flex-row items-center gap-4">
//         <Image
//           source={{ uri: item.image }}
//           className="w-[55px] h-[55px] rounded-lg"
//         />
//         <View>
//           <Text className="font-[inter-semibold] text-[16px]">{item.name}</Text>

// <View className="mt-2">
//   {item.complement &&
//     item.complement.map((complement, index) => {
//       return (
//         <Text
//           key={index}
//           className="text-[grey] "
//         >{` ${index + 1} ${complement.name}`}</Text>
//       );
//     })}
// </View>
//         </View>
//       </View>
//       <View>
//         <Text className="text-[16px] font-[inter-regular] text-right">{`R$ ${item.unit_price.toFixed(2).replace(".", ",")}`}</Text>
//         <View className="h-[40px] flex justify-center items-center gap-2 flex-row">
// <View className="border border-[#ddd] rounded-[100px] w-[29px] h-[29px] flex justify-center items-center">
//   <Text>+</Text>
// </View>
// <Text className="font-[inter-semibold] text-[16px] text-center">
//   1
// </Text>
// <View className="border border-[#ddd] rounded-[100px] w-[29px] h-[29px] flex justify-center items-center">
//   <Text>-</Text>
// </View>
//         </View>
//       </View>
//     </View>
//   );
// };

export default CardOrder;
