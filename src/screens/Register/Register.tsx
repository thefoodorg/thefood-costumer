import AnimatedButton from "@components/AnimatedButton";
import LoadingModal from "@components/LoadingModal";
import InputUi from "@components/ui/Input";
import { AuthRoutes } from "@constantes/routes";
import { useNavigation, useTheme } from "@react-navigation/native";
import { SOCIAL } from "@screens/Login/mock/social";
import Checkbox from "expo-checkbox";
import { formatPhone, formatCPF } from "@util/formatters";
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Image,
} from "react-native";
import { Navigation } from "src/types/RootStackParamList";
import useRegister from "./hooks/useRegister";
import { useRef } from "react";
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetView,
} from "@gorhom/bottom-sheet";

const RegisterScreen = () => {
  const { colors } = useTheme();
  const navigation = useNavigation<Navigation>();
  const bottomSheetRef = useRef<BottomSheet>(null);
  const { params, loading, errors, onChangeParams, onSubmit } = useRegister();

  const renderBackdrop = (props: any) => (
    <BottomSheetBackdrop
      {...props}
      disappearsOnIndex={-1}
      appearsOnIndex={0}
      pressBehavior="none"
      style={{ zIndex: 0 }}
    />
  );

  return (
    <SafeAreaView className="bg-[#fff] flex-1">
      <LoadingModal visible={loading} message="Carregando" />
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
              Crie sua nova conta{"\n"}
              <Text className="text-[#878787] text-[14px] font-[inter-regular]">
                Crie uma conta para começar a procurar a comida que você gosta
              </Text>
            </Text>
          </View>
          <View className="w-full gap-4 mt-[10px]">
            <InputUi
              error={errors.email}
              setValue={(text) => onChangeParams("email", text)}
              value={params.email}
              label="Endereço de email"
              placeholder="email@gmail.com"
            />
            <InputUi
              error={errors.name}
              setValue={(text) => onChangeParams("name", text)}
              value={params.name}
              label="Nome Completo"
              placeholder="Alber tstevano"
            />
            <InputUi
              error={errors.phone}
              setValue={(text) => onChangeParams("phone", formatPhone(text))}
              value={params.phone}
              label="Telefone"
              placeholder="(11) 99999-9999"
              keyboardType="phone-pad"
            />
            <InputUi
              error={errors.cpf}
              setValue={(text) => onChangeParams("cpf", formatCPF(text))}
              value={params.cpf}
              label="CPF"
              placeholder="000.000.000-00"
              keyboardType="numeric"
            />

            <InputUi
              error={errors.password}
              setValue={(text) => onChangeParams("password", text)}
              value={params.password}
              label="Senha"
              placeholder="**********"
              isHidden
            />
            <InputUi
              error={errors.confirmPassword}
              setValue={(text) => onChangeParams("confirmPassword", text)}
              value={params.confirmPassword}
              label="Confirmar senha"
              placeholder="**********"
              isHidden
            />
          </View>
          <View className="flex flex-row items-center gap-2 mt-2">
            <Checkbox
              onValueChange={(value) =>
                onChangeParams("termsAndPrivacySection", value)
              }
              value={params.termsAndPrivacySection}
            />
            <View className="mt-2">
              <View className="flex flex-row w-full flex-wrap">
                <Text>Concordo com os</Text>
                <TouchableOpacity>
                  <Text
                    style={{ color: colors.primary }}
                    className="font-[inter-semiBold]"
                  >
                    {" "}
                    Termos de Serviço{" "}
                  </Text>
                </TouchableOpacity>
                <Text> e a </Text>
              </View>
              <TouchableOpacity>
                <Text
                  style={{ color: colors.primary }}
                  className="font-[inter-semiBold]"
                >
                  Política de Privacidade
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          <View className="w-full mt-7">
            <AnimatedButton
              isDisable={params.termsAndPrivacySection === false}
              onPress={onSubmit}
            >
              <View
                className="h-[56px] w-full rounded-[100px] flex justify-center items-center"
                style={{ backgroundColor: colors.primary }}
              >
                <Text className="text-[#fff] font-[inter-semiBold]">
                  Registrar
                </Text>
              </View>
            </AnimatedButton>
          </View>
          <View className="w-full mt-5">
            <View className="relative h-[20px] fled justify-center items-center">
              <View className="w-full border-[0.5px] border-[#878787]"></View>
              <View className="absolute w-full top-0 h-full flex justify-center items-center">
                <Text className="bg-[#fff] ps-3 pe-3 text-[#878787]">
                  Ou faça login com
                </Text>
              </View>
            </View>
          </View>
          <View className="flex flex-row justify-center items-center gap-3 w-full mt-7">
            {SOCIAL.map((item, index) => (
              <AnimatedButton key={index}>
                <View className="w-[50px] flex justify-center items-center h-[50px] rounded-[100px] border border-[#D6D6D6]">
                  <Image
                    source={item.url}
                    style={{ resizeMode: "contain" }}
                    className="w-[24px] h-[24px]"
                  />
                </View>
              </AnimatedButton>
            ))}
          </View>
          <View className="mt-[20px] w-full flex flex-row justify-center items-center">
            <Text>
              Já tem uma conta?{" "}
              <TouchableOpacity
                className="mt-[7px]"
                activeOpacity={0.7}
                onPress={() => navigation.navigate(AuthRoutes.REGISTER)}
              >
                <Text
                  className="font-[inter-semiBold]"
                  style={{ color: colors.primary }}
                >
                  Fazer Login
                </Text>
              </TouchableOpacity>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        backdropComponent={renderBackdrop}
      >
        <BottomSheetView
          style={[
            {
              flex: 1,
              paddingHorizontal: 24,
              paddingTop: 20,
              paddingBottom: 30,
              alignItems: "center",
              position: "relative",
            },
            { zIndex: 20 },
          ]}
        >
          <View>
            <Image
              source={require("@assets/Mask-group.png")}
              style={{ resizeMode: "contain" }}
              className="w-[70px] h-[70px]"
            />
          </View>
          <Text className="text-[24px] mt-[30px] font-[sen-semiBold] text-[#101010]">
            Erro ao Criar Conta
          </Text>
          <Text className="text-[#878787] font-[inter-regular] mt-3 text-center text-[17px]">
            Não foi possivel criar a conta, tente novamente, em breve
          </Text>
          <View className="w-full mt-[40px]">
            <AnimatedButton>
              <View
                className="h-[56px] rounded-[10px] w-full flex justify-center items-center"
                style={{ backgroundColor: colors.primary }}
              >
                <Text className="text-[#fff] text-[18px]">Fechar</Text>
              </View>
            </AnimatedButton>
          </View>
        </BottomSheetView>
      </BottomSheet>
    </SafeAreaView>
  );
};

export default RegisterScreen;
