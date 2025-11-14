import AnimatedButton from "@components/AnimatedButton";
import LoadingModal from "@components/LoadingModal";
import InputUi from "@components/ui/Input";
import { AuthRoutes } from "@constantes/routes";
import { useNavigation, useTheme } from "@react-navigation/native";
import {
  SafeAreaView,
  View,
  Text,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Navigation } from "src/types/RootStackParamList";
import { formatCEP } from "@util/formatCEP";
import useRegisterAddress from "./hooks/useRegisterAddress";

const RegisterAddressScreen = () => {
  const { colors } = useTheme();
  const navigation = useNavigation<Navigation>();
  const { params, loading, errors, onChangeParams, onSubmit } = useRegisterAddress();

  return (
    <SafeAreaView className="bg-[#fff] flex-1">
      <LoadingModal visible={loading} message="Finalizando cadastro..." />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{
            padding: 16,
            flexGrow: 1,
            justifyContent: "center",
          }}
          keyboardShouldPersistTaps="handled"
        >
          <View>
            <Text className="text-[32px] font-[inter-semiBold]">
              Onde você está?{"\n"}
              <Text className="text-[#878787] text-[14px] font-[inter-regular]">
                Precisamos do seu endereço para entregar seus pedidos
              </Text>
            </Text>
          </View>
          
          <View className="w-full gap-4 mt-[30px]">
            <InputUi
              error={errors.zipCode}
              setValue={(text) => onChangeParams("zipCode", formatCEP(text))}
              value={params.zipCode}
              label="CEP"
              placeholder="00000-000"
            />
            <InputUi
              error={errors.street}
              setValue={(text) => onChangeParams("street", text)}
              value={params.street}
              label="Rua"
              placeholder="Nome da rua"
            />
            <View className="flex-row gap-3">
              <View className="flex-1">
                <InputUi
                  error={errors.number}
                  setValue={(text) => onChangeParams("number", text)}
                  value={params.number}
                  label="Número"
                  placeholder="123"
                />
              </View>
              <View className="flex-1">
                <InputUi
                  setValue={(text) => onChangeParams("complement", text)}
                  value={params.complement}
                  label="Complemento"
                  placeholder="Apto 101"
                />
              </View>
            </View>
            <InputUi
              error={errors.neighborhood}
              setValue={(text) => onChangeParams("neighborhood", text)}
              value={params.neighborhood}
              label="Bairro"
              placeholder="Nome do bairro"
            />
            <View className="flex-row gap-3">
              <View className="flex-1">
                <InputUi
                  error={errors.city}
                  setValue={(text) => onChangeParams("city", text)}
                  value={params.city}
                  label="Cidade"
                  placeholder="São Paulo"
                />
              </View>
              <View className="w-20">
                <InputUi
                  error={errors.state}
                  setValue={(text) => onChangeParams("state", text)}
                  value={params.state}
                  label="UF"
                  placeholder="SP"
                />
              </View>
            </View>
            <InputUi
              setValue={(text) => onChangeParams("reference", text)}
              value={params.reference}
              label="Ponto de referência"
              placeholder="Próximo ao mercado"
            />
          </View>

          <View className="w-full mt-7">
            <AnimatedButton onPress={onSubmit}>
              <View
                className="h-[56px] w-full rounded-[100px] flex justify-center items-center"
                style={{ backgroundColor: colors.primary }}
              >
                <Text className="text-[#fff] font-[inter-semiBold]">
                  Finalizar Cadastro
                </Text>
              </View>
            </AnimatedButton>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default RegisterAddressScreen;