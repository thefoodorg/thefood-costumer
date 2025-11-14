import AnimatedButton from "@components/AnimatedButton";
import HeaderComponent from "@components/Header";
import { useTheme } from "@react-navigation/native";
import { SafeAreaView } from "moti";
import {
  Image,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import useVerifyEmail from "./hooks/useVerifyEmail";

const VerifyEmail = () => {
  const { colors } = useTheme();
  const {
    code,
    time,
    loading,
    inputRefs,
    onChangeCode,
    resendCode,
    onSubmit,
    handleChange,
  } = useVerifyEmail();

  return (
    <SafeAreaView className="flex-1 bg-[#fff]">
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: "space-between",
          }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="p-[16px]">
            <HeaderComponent title="OTP" noBack={false} />

            <View className="mt-4">
              <Text className="text-[32px] font-[inter-bold]">
                Verifique sua nova conta{"\n"}
                <Text className="text-[#878787] text-[14px] font-[inter-regular]">
                  Digite o código de verificação enviado para seu e-mail
                  sample@example.com
                </Text>
              </Text>
            </View>

            {/* Inputs OTP */}
            <View className="flex justify-center items-center flex-row gap-4 mt-[30px]">
              {code.map((digit, index) => (
                <View
                  key={index}
                  className="border border-[#EAEAEA] h-[72px] w-[75px] rounded-[12px]"
                >
                  <TextInput
                    ref={(el) => {
                      inputRefs.current[index] = el;
                    }}
                    className="w-full h-full text-center text-[32px] font-[inter-regular]"
                    keyboardType="number-pad"
                    maxLength={1}
                    value={digit}
                    onChangeText={(value) => handleChange(index, value)}
                  />
                </View>
              ))}
            </View>

            {/* Reenvio */}
            <View className="flex flex-row items-center justify-center mt-[50px]">
              <Text>Não recebeu o código? </Text>
              <TouchableOpacity disabled={time > 0} onPress={resendCode}>
                <Text
                  style={{ color: time > 0 ? "#999" : colors.primary }}
                  className="font-[inter-semiBold]"
                >
                  Reenvie
                </Text>
              </TouchableOpacity>
            </View>

            {/* Timer */}
            <View className="flex flex-row items-center justify-center gap-1 mt-[10px]">
              <Image
                style={{ tintColor: "#878787" }}
                source={require("@assets/icon/clock-hour-5.png")}
                className="w-[19px] h-[19px]"
              />
              <Text className="text-[#878787] text-[14px] font-[inter-regular]">
                00:{time.toString().padStart(2, "0")}
              </Text>
            </View>
          </View>

          <View className="p-[16px]">
            <AnimatedButton onPress={onSubmit} isDisable={loading}>
              <View
                className="h-[56px] w-full rounded-[100px] flex justify-center items-center"
                style={{
                  backgroundColor: loading ? "#ccc" : colors.primary,
                }}
              >
                <Text className="text-[#fff] font-[inter-semiBold]">
                  {loading ? "Verificando..." : "Verificar"}
                </Text>
              </View>
            </AnimatedButton>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default VerifyEmail;
