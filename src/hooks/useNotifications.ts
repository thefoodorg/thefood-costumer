import { useEffect, useRef } from "react";
import * as Notifications from "expo-notifications";
import { NotificationService } from "@service/NotificationService";

export const useNotifications = () => {
  const notificationListener = useRef<Notifications.Subscription | null>(null);
  const responseListener = useRef<Notifications.Subscription | null>(null);

  useEffect(() => {
    // Listener para notificações recebidas
    notificationListener.current =
      Notifications.addNotificationReceivedListener((notification) => {
        console.log("Notificação recebida:", notification);
      });

    // Listener para quando usuário toca na notificação
    responseListener.current =
      Notifications.addNotificationResponseReceivedListener((response) => {
        console.log("Notificação tocada:", response);
        // Aqui você pode navegar para uma tela específica
      });

    return () => {
      if (notificationListener.current) {
        notificationListener.current.remove();
      }
      if (responseListener.current) {
        responseListener.current.remove();
      }
    };
  }, []);

  return {
    sendLocalNotification: (title: string, body: string) => 
      NotificationService.sendLocalNotification(title, body),
    sendOrderStatusNotification: (status: string, orderId: string) =>
      NotificationService.sendOrderStatusNotification(status, orderId),
  };
};
