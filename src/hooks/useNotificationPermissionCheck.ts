import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NotificationService } from '@service/NotificationService';
import { AuthRoutes } from '@constantes/routes';

const NOTIFICATION_PERMISSION_ASKED = '@notification_permission_asked';

export const useNotificationPermissionCheck = () => {
  const navigation = useNavigation();

  const checkAndShowPermission = async () => {
    try {
      const permissionStatus = await NotificationService.checkPermissionStatus();
      console.log('Status da permissão:', permissionStatus);
      
      if (permissionStatus !== 'granted') {
        const hasAsked = await AsyncStorage.getItem(NOTIFICATION_PERMISSION_ASKED);
        console.log('Já perguntou antes:', hasAsked);
        
        if (!hasAsked) {
          console.log('Navegando para tela de permissão');
          navigation.navigate(AuthRoutes.NOTIFICATION_PERMISSION as never);
          await AsyncStorage.setItem(NOTIFICATION_PERMISSION_ASKED, 'true');
        }
      }
    } catch (error) {
      console.log('Erro ao verificar permissão de notificação:', error);
    }
  };

  const resetPermissionCheck = async () => {
    await AsyncStorage.removeItem(NOTIFICATION_PERMISSION_ASKED);
    console.log('Reset da verificação de permissão');
  };

  return { checkAndShowPermission, resetPermissionCheck };
};