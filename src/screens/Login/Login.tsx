import AnimatedButton from "@components/AnimatedButton";
import LoadingModal from "@components/LoadingModal";
import InputUi from "@components/ui/Input";
import { useNavigation, useTheme } from "@react-navigation/native";
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Image,
} from "react-native";
import { SOCIAL } from "./mock/social";
import { Navigation } from "src/types/RootStackParamList";
import { AppRoutes, AuthRoutes } from "@constantes/routes";
import { useState } from "react";
import AuthService from "@service/AuthService";
import { useAuth } from "../../contexts/AuthContext";
import { useNotificationPermissionCheck } from "@hooks/useNotificationPermissionCheck";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NotificationService } from '@service/NotificationService';

const LoginScreen = () => {
  const { colors } = useTheme();
  const navigation = useNavigation<Navigation>();
  const [isChecked, setChecked] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const { login } = useAuth();
  const { checkAndShowPermission, resetPermissionCheck } = useNotificationPermissionCheck();

  const authService = new AuthService();

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      alert('Preencha email e senha');
      return;
    }

    setLoading(true);
    try {
      const response = await authService.login(email, password);
      
      // Verificar permissão de notificação antes do login
      const permissionStatus = await NotificationService.checkPermissionStatus();
      const hasAsked = await AsyncStorage.getItem('@notification_permission_asked');
      
      if (permissionStatus !== 'granted' && !hasAsked) {
        // Navegar para tela de permissão antes de fazer login
        (navigation as any).navigate(AuthRoutes.NOTIFICATION_PERMISSION, { 
          loginData: response 
        });
        await AsyncStorage.setItem('@notification_permission_asked', 'true');
        return; // Não fazer login ainda
      }
      
      await login(response.access_token, response.refresh_token, response.user);
      console.log('Login realizado:', response);
    } catch (error) {
      console.error('Erro no login:', error);
      alert('Email ou senha incorretos');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#fff]">
      <LoadingModal visible={loading} message="Fazendo login..." />
      <View className="p-[16px] w-full flex-1 flex justify-center items-start flex-col">
        <View>
          <Text className="text-[32px] font-[inter-bold]">
            Bem-vindo de volta!{"\n"}
            <Text className="text-[#878787] text-[14px] font-[inter-regular]">
              Vamos fazer login.
            </Text>
          </Text>
        </View>
        <View className="w-full gap-6 mt-[50px]">
          <InputUi
            label="Endereço de email"
            placeholder="Albertstevano@gmail.com"
            value={email}
            setValue={setEmail}
          />
          <InputUi 
            label="Senha" 
            placeholder="**********" 
            isHidden 
            value={password}
            setValue={setPassword}
          />
        </View>
        <View className="w-full flex justify-center mt-5 items-end">
          <TouchableOpacity>
            <Text
              style={{ color: colors.primary }}
              className="font-[inter-medium] text-[15px]"
            >
              Esqueci da senha?
            </Text>
          </TouchableOpacity>
        </View>
        <View className="w-full mt-7">
          <AnimatedButton onPress={handleLogin} isDisable={loading}>
            <View
              className="h-[56px] w-full rounded-[100px] flex justify-center items-center"
              style={{ backgroundColor: colors.primary }}
            >
              <Text className="text-[#fff] font-[inter-semiBold]">
                {loading ? 'Entrando...' : 'Login'}
              </Text>
            </View>
          </AnimatedButton>
        </View>
        <View className="w-full mt-7">
          <View className="relative h-[20px] fled justify-center items-center">
            <View className="w-full border-[0.5px] border-[#878787]"></View>
            <View className="absolute w-full top-0 h-full flex justify-center items-center">
              <Text className="bg-[#fff] ps-3 pe-3">Ou entre com</Text>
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
        <View className="mt-[50px] w-full flex flex-row justify-center items-center">
          <Text>
            Não tem uma conta?{" "}
            <TouchableOpacity
              className="mt-[7px]"
              activeOpacity={0.7}
              onPress={() => navigation.navigate(AuthRoutes.REGISTER)}
            >
              <Text
                className="font-[inter-semiBold]"
                style={{ color: colors.primary }}
              >
                Cadastre-se
              </Text>
            </TouchableOpacity>
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;
