import {
  SafeAreaView,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  Animated,
} from "react-native";
import { useNavigation, useTheme } from "@react-navigation/native";
import { PanGestureHandler, State } from "react-native-gesture-handler";
import HeaderComponent from "@components/Header";
import AnimatedButton from "@components/AnimatedButton";
import { Navigation } from "src/types/RootStackParamList";
import { AppRoutes } from "@constantes/routes";
import { useAddresses } from "@hooks/useAddresses";
import { MapPin, Plus, Trash2 } from "lucide-react-native";
import React, { useRef, useState } from "react";
import AddressSkeleton from "@components/AddressSkeleton";
import BottomSheet from "@components/BottomSheet";

// Componente separado para cada item de endereço
const AddressItem = React.forwardRef(
  (
    { address, index, colors, navigation, handleDeleteAddress }: any,
    ref: any
  ) => {
    const translateX = useRef(new Animated.Value(0)).current;

    const closeSwipe = () => {
      Animated.timing(translateX, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start();
    };

    // Expor função para fechar este swipe
    React.useImperativeHandle(ref, () => ({
      close: closeSwipe,
    }));

    const onGestureEvent = Animated.event(
      [{ nativeEvent: { translationX: translateX } }],
      { useNativeDriver: true }
    );

    const onHandlerStateChange = (event: any) => {
      if (event.nativeEvent.state === State.BEGAN) {
        // Fechar outros swipes quando começar a arrastar este
        handleDeleteAddress.closeOthers &&
          handleDeleteAddress.closeOthers(index);
      }

      if (event.nativeEvent.state === State.END) {
        const { translationX } = event.nativeEvent;

        if (translationX < -100) {
          // Swipe para esquerda - mostrar opção deletar
          Animated.timing(translateX, {
            toValue: -80,
            duration: 200,
            useNativeDriver: true,
          }).start();
        } else {
          // Voltar posição original
          closeSwipe();
        }
      }
    };

    return (
      <View className="mb-3 relative">
        {/* Botão de deletar (atrás) */}
        <TouchableOpacity
          onPress={() => {
            closeSwipe();
            handleDeleteAddress(address.id, address.title);
          }}
          className="absolute w-[200px] right-0 top-0 bottom-0 bg-red-500 rounded-r-[20px] flex justify-center items-center"
        >
          <View className="flex justify-center items-center ms-[110px]">
            <Trash2 size={20} color="white" />
          </View>
        </TouchableOpacity>

        {/* Card do endereço */}
        <PanGestureHandler
          onGestureEvent={onGestureEvent}
          onHandlerStateChange={onHandlerStateChange}
        >
          <Animated.View
            style={{
              transform: [{ translateX }],
            }}
          >
            <TouchableOpacity
              className={`bg-gray-50 rounded-[20px] p-4 ${
                index === 0 ? "border-2" : "border border-gray-200"
              }`}
              style={{ borderColor: index === 0 ? colors.primary : "#E5E7EB" }}
              activeOpacity={1}
              onPress={() => {
                closeSwipe();
                navigation.goBack();
              }}
            >
              <View className="flex-row items-center mb-2">
                <MapPin
                  size={20}
                  color={index === 0 ? colors.primary : "#9CA3AF"}
                />
                <Text
                  className={`text-[16px] font-bold ml-2 ${
                    index === 0 ? "text-gray-800" : "text-gray-600"
                  }`}
                >
                  {address.title}
                </Text>
                {index === 0 && (
                  <View className="ml-auto">
                    <View
                      className="w-5 h-5 rounded-full"
                      style={{ backgroundColor: colors.primary }}
                    >
                      <Text className="text-white text-center text-[12px] leading-5">
                        ✓
                      </Text>
                    </View>
                  </View>
                )}
              </View>
              <Text className="text-[15px] text-gray-800 ml-6">
                {address.getFullAddress()}
              </Text>
              <Text className="text-[13px] text-gray-500 ml-6 mt-1">
                {address.getLocationString()}
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </PanGestureHandler>
      </View>
    );
  }
);

const AddressSelectScreen = () => {
  const { colors } = useTheme();
  const navigation = useNavigation<Navigation>();
  const { addresses, loading, error, deleteAddress } = useAddresses();
  const addressRefs = useRef<any[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedAddress, setSelectedAddress] = useState<{id: string, title: string} | null>(null);

  const closeAllSwipes = () => {
    addressRefs.current.forEach((ref) => {
      if (ref && ref.close) {
        ref.close();
      }
    });
  };

  const closeOthersExcept = (exceptIndex: number) => {
    addressRefs.current.forEach((ref, index) => {
      if (ref && ref.close && index !== exceptIndex) {
        ref.close();
      }
    });
  };

  const handleDeleteAddress = (id: string, title: string) => {
    setSelectedAddress({ id, title });
    setShowDeleteModal(true);
  };
  
  const confirmDelete = () => {
    if (selectedAddress) {
      deleteAddress(selectedAddress.id);
      setShowDeleteModal(false);
      setSelectedAddress(null);
    }
  };
  
  const cancelDelete = () => {
    setShowDeleteModal(false);
    setSelectedAddress(null);
  };

  // Adicionar função para fechar outros
  handleDeleteAddress.closeOthers = closeOthersExcept;

  return (
    <SafeAreaView className="flex-1 bg-[#fff]">
      <View className="px-4 py-2">
        <HeaderComponent title="Selecionar Endereço" noBack={false} />
      </View>

      <View
        className="flex-1"
        onStartShouldSetResponder={() => true}
        onResponderGrant={closeAllSwipes}
      >
        <ScrollView className="flex-1 px-4">
          {loading ? (
            <View className="py-4">
              <AddressSkeleton />
              <AddressSkeleton />
              <AddressSkeleton />
            </View>
          ) : error ? (
            <View className="flex-1 justify-center items-center py-10">
              <Text className="text-red-500 text-center">{error}</Text>
            </View>
          ) : addresses.length === 0 ? (
            <View className="flex-1 justify-center items-center py-10">
              <MapPin size={48} color="#9CA3AF" />
              <Text className="text-gray-500 text-center mt-4">
                Nenhum endereço cadastrado
              </Text>
              <Text className="text-gray-400 text-center mt-1">
                Adicione seu primeiro endereço
              </Text>
            </View>
          ) : (
            addresses.map((address, index) => (
              <AddressItem
                key={address.id}
                ref={(ref: any) => (addressRefs.current[index] = ref)}
                address={address}
                index={index}
                colors={colors}
                navigation={navigation}
                handleDeleteAddress={handleDeleteAddress}
              />
            ))
          )}

          <TouchableOpacity
            className="bg-white rounded-[15px] p-3 mb-4 border border-gray-200"
            activeOpacity={0.7}
            onPress={() => navigation.navigate(AppRoutes.ADDRESS_CREATE)}
          >
            <View className="flex-row items-center justify-center">
              <Plus size={18} color="#9CA3AF" />
              <Text className="text-[14px] font-medium ml-2 text-gray-500">
                Adicionar Novo Endereço
              </Text>
            </View>
          </TouchableOpacity>
        </ScrollView>
      </View>

      <View className="px-4 pb-4">
        <AnimatedButton onPress={() => navigation.goBack()}>
          <View
            style={{ backgroundColor: colors.primary }}
            className="h-[56px] rounded-[100px] w-full flex justify-center items-center"
          >
            <Text className="text-white text-[18px] font-semibold">
              Confirmar Endereço
            </Text>
          </View>
        </AnimatedButton>
      </View>
      
      <BottomSheet
        visible={showDeleteModal}
        onClose={cancelDelete}
        title="Excluir Endereço"
      >
        <Text className="text-[16px] text-gray-600 text-center mb-6">
          Deseja excluir o endereço "{selectedAddress?.title}"?
        </Text>
        
        <View className="flex-row gap-3">
          <TouchableOpacity
            className="flex-1 bg-gray-100 rounded-[12px] py-4"
            onPress={cancelDelete}
          >
            <Text className="text-[16px] font-semibold text-gray-700 text-center">
              Cancelar
            </Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            className="flex-1 bg-red-500 rounded-[12px] py-4"
            onPress={confirmDelete}
          >
            <Text className="text-[16px] font-semibold text-white text-center">
              Excluir
            </Text>
          </TouchableOpacity>
        </View>
      </BottomSheet>
    </SafeAreaView>
  );
};

export default AddressSelectScreen;
