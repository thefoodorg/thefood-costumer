import {
  SafeAreaView,
  Text,
  View,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useNavigation, useTheme } from "@react-navigation/native";
import HeaderComponent from "@components/Header";
import AnimatedButton from "@components/AnimatedButton";
import InputUi from "@components/ui/Input";
import { Navigation } from "src/types/RootStackParamList";
import { useAddresses } from "@hooks/useAddresses";
import { DeliveryAddress } from "@models/delivery-address.model";
import { useState } from "react";

const AddressCreateScreen = () => {
  const { colors } = useTheme();
  const navigation = useNavigation<Navigation>();
  const { createAddress } = useAddresses();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    street: "",
    number: "",
    complement: "",
    neighborhood: "",
    city: "",
    zipCode: "",
  });

  const handleSave = async () => {
    try {
      setLoading(true);
      const addressData = {
        title: form.title,
        street: form.street,
        number: form.number,
        complement: form.complement || undefined,
        neighborhood: form.neighborhood,
        city: form.city,
        state: "SP",
        zip: form.zipCode
      };
      
      await createAddress(addressData as any);
      navigation.goBack();
    } catch (error) {
      console.error("Erro ao salvar endereço:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#fff]">
      <View className="px-4 py-2">
        <HeaderComponent title="Novo Endereço" noBack={false} />
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          className="flex-1 px-4"
          contentContainerStyle={{ paddingBottom: 20 }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="w-full gap-4 mt-4">
            <InputUi
              setValue={(text) => setForm({ ...form, title: text })}
              value={form.title}
              label="Nome do endereço"
              placeholder="Ex: Casa, Trabalho, etc."
            />

            <View className="flex-row gap-3">
              <View className="flex-1">
                <InputUi
                  setValue={(text) => setForm({ ...form, street: text })}
                  value={form.street}
                  label="Rua"
                  placeholder="Nome da rua"
                />
              </View>
              <View className="w-20">
                <InputUi
                  setValue={(text) => setForm({ ...form, number: text })}
                  value={form.number}
                  label="Número"
                  placeholder="123"
                />
              </View>
            </View>

            <InputUi
              setValue={(text) => setForm({ ...form, complement: text })}
              value={form.complement}
              label="Complemento (opcional)"
              placeholder="Apartamento, bloco, etc."
            />

            <InputUi
              setValue={(text) => setForm({ ...form, neighborhood: text })}
              value={form.neighborhood}
              label="Bairro"
              placeholder="Nome do bairro"
            />

            <View className="flex-row gap-3">
              <View className="flex-1">
                <InputUi
                  setValue={(text) => setForm({ ...form, city: text })}
                  value={form.city}
                  label="Cidade"
                  placeholder="Nome da cidade"
                />
              </View>
              <View className="w-28">
                <InputUi
                  setValue={(text) => setForm({ ...form, zipCode: text })}
                  value={form.zipCode}
                  label="CEP"
                  placeholder="12345-678"
                />
              </View>
            </View>
          </View>
        </ScrollView>

        <View className="px-4 pb-4">
          <AnimatedButton onPress={handleSave} disabled={loading}>
            <View
              style={{ 
                backgroundColor: loading ? '#ccc' : colors.primary,
                opacity: loading ? 0.7 : 1 
              }}
              className="h-[56px] rounded-[100px] w-full flex justify-center items-center"
            >
              <Text className="text-[#fff] font-[inter-semiBold]">
                {loading ? "Salvando..." : "Salvar Endereço"}
              </Text>
            </View>
          </AnimatedButton>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default AddressCreateScreen;
