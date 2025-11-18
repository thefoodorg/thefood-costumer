import React from 'react';
import { View, Text, TouchableOpacity, Alert, Linking } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { NotificationService } from '@service/NotificationService';
import { useAuth } from '../../contexts/AuthContext';
import { styles } from './styles';

export const NotificationPermission = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { login } = useAuth();
  
  // Pegar dados do login da rota (se houver)
  const loginData = (route.params as any)?.loginData;

  const completeLogin = async () => {
    if (loginData) {
      await login(loginData.access_token, loginData.refresh_token, loginData.user);
    }
  };

  const handleAllowNotifications = async () => {
    console.log('Usuário clicou em permitir notificações');
    const token = await NotificationService.registerForPushNotifications();
    console.log('Token de push recebido:', token);
    
    // Verificar se a permissão foi realmente concedida
    const newStatus = await NotificationService.checkPermissionStatus();
    console.log('Novo status da permissão:', newStatus);
    
    if (newStatus === 'denied') {
      Alert.alert(
        'Permissão Negada',
        'Para receber notificações sobre seus pedidos, você precisa permitir nas configurações do seu dispositivo.',
        [
          { text: 'Pular', onPress: () => completeLogin() },
          { text: 'Abrir Configurações', onPress: () => {
            Linking.openSettings();
            completeLogin();
          }}
        ]
      );
      return;
    }
    
    await completeLogin();
  };

  const handleSkip = async () => {
    console.log('Usuário pulou as notificações');
    await completeLogin();
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.icon}>🔔</Text>
        
        <Text style={styles.title}>Ativar Notificações</Text>
        
        <Text style={styles.description}>
          Receba atualizações em tempo real sobre seus pedidos e ofertas especiais.
          {"\n\n"}
          <Text style={{ fontWeight: '600', color: '#FF6B35' }}>
            Atenção: Após clicar em "Permitir", aparecerá um alerta do sistema. Clique em "Permitir" para ativar as notificações.
          </Text>
        </Text>

        <View style={styles.benefits}>
          <Text style={styles.benefit}>🔔 Status do pedido em tempo real</Text>
          <Text style={styles.benefit}>🎉 Ofertas e promoções exclusivas</Text>
          <Text style={styles.benefit}>⏰ Lembretes importantes</Text>
        </View>
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity 
          style={styles.allowButton} 
          onPress={handleAllowNotifications}
        >
          <Text style={styles.allowText}>Permitir Notificações</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.skipButton} 
          onPress={handleSkip}
        >
          <Text style={styles.skipText}>Pular por Agora</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};