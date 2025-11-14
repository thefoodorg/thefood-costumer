import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

interface Props {
  label?: string;
  placeholder?: string;
  isHidden?: boolean;
  error?: string;
  value: string;
  setValue: (text: string) => void;
}

const InputUi: React.FC<Props> = ({
  label,
  placeholder,
  isHidden,
  value,
  error,
  setValue,
}) => {
  const [hide, setHide] = useState(isHidden); // controlar se mostra/oculta senha

  return (
    <View className="w-full">
      {label && (
        <Text className="font-[inter-medium] text-[15px] mb-2">{label}</Text>
      )}

      <View className="flex flex-row h-[52px] w-full border border-[#D6D6D6] rounded-[8px] items-center">
        <TextInput
          value={value}
          onChangeText={(text) => setValue(text)}
          className="flex-1 h-full ps-4"
          placeholder={placeholder}
          secureTextEntry={hide}
        />
        {isHidden && (
          <TouchableOpacity onPress={() => setHide(!hide)} className="pr-4">
            <FontAwesome5
              name={hide ? "eye" : "eye-slash"}
              size={24}
              color="black"
            />
          </TouchableOpacity>
        )}
      </View>
      {error && <Text>{error}</Text>}
    </View>
  );
};

export default InputUi;
