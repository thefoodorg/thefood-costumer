import * as Notifications from 'expo-notifications';
import * as Device from 'expo-device';
import { Platform } from 'react-native';

// Configuração das notificações
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export class NotificationService {
  static async checkPermissionStatus(): Promise<string> {
    const { status } = await Notifications.getPermissionsAsync();
    return status;
  }

  static async registerForPushNotifications(): Promise<string | null> {
    let token = null;

    if (Device.isDevice) {
      const { status } = await Notifications.requestPermissionsAsync();

      if (status !== 'granted') {
        console.log('Permissão para notificações negada');
        return null;
      }

      token = (await Notifications.getExpoPushTokenAsync()).data;
      console.log('Push token:', token);
    } else {
      console.log('Deve usar um dispositivo físico para push notifications');
    }

    if (Platform.OS === 'android') {
      Notifications.setNotificationChannelAsync('default', {
        name: 'default',
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: '#FF231F7C',
      });
    }

    return token;
  }

  static async sendLocalNotification(title: string, body: string) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        sound: 'default',
      },
      trigger: null, // Imediata
    });
  }

  static async sendOrderStatusNotification(status: string, orderId: string) {
    const notifications = {
      confirmed: {
        title: 'Pedido Confirmado! 🎉',
        body: `Seu pedido #${orderId} foi confirmado e está sendo preparado.`
      },
      preparing: {
        title: 'Preparando seu pedido 👨‍🍳',
        body: `Seu pedido #${orderId} está sendo preparado com carinho.`
      },
      ready: {
        title: 'Pedido Pronto! 🍕',
        body: `Seu pedido #${orderId} está pronto para entrega.`
      },
      delivered: {
        title: 'Pedido Entregue! ✅',
        body: `Seu pedido #${orderId} foi entregue. Bom apetite!`
      }
    };

    const notification = notifications[status as keyof typeof notifications];
    if (notification) {
      await this.sendLocalNotification(notification.title, notification.body);
    }
  }
}