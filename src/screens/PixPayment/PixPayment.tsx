import React, { useEffect, useState, useRef } from 'react';
import { View, Text, TouchableOpacity, Alert, Clipboard, SafeAreaView } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { ArrowLeft, CheckCircle } from 'lucide-react-native';
import { AppRoutes, TabRoutes } from '@constantes/routes';
import { usePayment } from '@contexts/PaymentContext';
import BottomSheet from '@components/BottomSheet';
import AnimatedButton from '@components/AnimatedButton';
import { styles } from './styles';

export const PixPayment = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { payment } = route.params as any;
  const { checkPaymentStatus } = usePayment();
  
  const [timeLeft, setTimeLeft] = useState(0);
  const [paymentStatus, setPaymentStatus] = useState(payment?.status || 'PENDING');
  const [isCheckingStatus, setIsCheckingStatus] = useState(false);
  const [showSuccessSheet, setShowSuccessSheet] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const statusCheckRef = useRef<NodeJS.Timeout | null>(null);
  const pixCode = payment?.pix_copy_paste || 'Código PIX não disponível';

  useEffect(() => {
    if (!payment) return;
    
    // Calcular tempo inicial
    const initialTime = payment.getTimeLeftInSeconds();
    setTimeLeft(initialTime);
    
    if (payment.isExpired()) {
      Alert.alert(
        'Tempo Esgotado',
        'O tempo para pagamento PIX já expirou.',
        [{ text: 'OK', onPress: () => (navigation as any).navigate('BottomTabs') }]
      );
      return;
    }

    timerRef.current = setInterval(() => {
      const currentTimeLeft = payment.getTimeLeftInSeconds();
      setTimeLeft(currentTimeLeft);
      
      if (currentTimeLeft <= 0) {
        if (timerRef.current) clearInterval(timerRef.current);
        Alert.alert(
          'Tempo Esgotado',
          'O tempo para pagamento expirou. Seu pedido foi cancelado.',
          [{ text: 'OK', onPress: () => (navigation as any).navigate('BottomTabs') }]
        );
      }
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [navigation, payment]);

  // Polling para verificar status do pagamento
  useEffect(() => {
    if (!payment?.asaas_payment_id || paymentStatus === 'RECEIVED') return;

    statusCheckRef.current = setInterval(async () => {
      if (isCheckingStatus) return; // Evita requisições simultâneas
      
      setIsCheckingStatus(true);
      try {
        const updatedPayment = await checkPaymentStatus(payment.asaas_payment_id);
        
        if (updatedPayment.status === 'RECEIVED') {
          setPaymentStatus('RECEIVED');
          // Para o timer e o polling
          if (timerRef.current) clearInterval(timerRef.current);
          if (statusCheckRef.current) clearInterval(statusCheckRef.current);
          // Mostra o BottomSheet
          setShowSuccessSheet(true);
        }
      } catch (error: any) {
        if (error.code === 'ECONNABORTED' || error.message?.includes('timeout')) {
          console.log('Timeout na verificação de status - tentando novamente...');
        } else {
          console.error('Erro ao verificar status:', error);
        }
      } finally {
        setIsCheckingStatus(false);
      }
    }, 5000); // Verifica a cada 5 segundos

    return () => {
      if (statusCheckRef.current) clearInterval(statusCheckRef.current);
    };
  }, [payment?.asaas_payment_id]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const copyPixCode = () => {
    Clipboard.setString(pixCode);
    Alert.alert('Copiado!', 'Código PIX copiado para a área de transferência');
  };

  const handlePaymentSuccess = () => {
    setShowSuccessSheet(false);
    // Navega para a aba de pedidos em andamento
    (navigation as any).navigate('BottomTabs', {
      screen: TabRoutes.LIST_ORDER
    });
  };

  const progress = timeLeft > 0 ? (300 - timeLeft) / 300 : 1; // 5 minutos

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      {/* Custom Header */}
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#E5E7EB'
      }}>
        <TouchableOpacity 
          onPress={() => (navigation as any).navigate(AppRoutes.BOTTOM_TABS)}
          style={{ marginRight: 16 }}
        >
          <ArrowLeft size={24} color="#374151" />
        </TouchableOpacity>
        <Text style={{ fontSize: 18, fontWeight: '600', color: '#111827' }}>
          Pagamento PIX
        </Text>
      </View>
      
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Pagamento PIX</Text>
        <Text style={styles.orderId}>Pedido #{payment?.order_id}</Text>
        {paymentStatus === 'RECEIVED' && (
          <Text style={{ color: '#10B981', fontWeight: '600', marginTop: 8 }}>
            ✅ Pagamento Confirmado!
          </Text>
        )}
      </View>

      <View style={styles.timerContainer}>
        <Text style={styles.timerText}>Tempo restante: {formatTime(timeLeft)}</Text>
        <View style={styles.progressBarContainer}>
          <View 
            style={[styles.progressBar, { width: `${progress * 100}%` }]}
          />
        </View>
      </View>

      <View style={styles.pixContainer}>
        <Text style={styles.pixTitle}>Código PIX Copia e Cola</Text>
        
        <View style={styles.pixCodeContainer}>
          <Text style={styles.pixCode} numberOfLines={3}>
            {pixCode}
          </Text>
        </View>

        <TouchableOpacity style={styles.copyButton} onPress={copyPixCode}>
          <Text style={styles.copyButtonText}>📋 Copiar Código PIX</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.instructions}>
        <Text style={styles.instructionTitle}>Como pagar:</Text>
        <Text style={styles.instruction}>1. Abra o app do seu banco</Text>
        <Text style={styles.instruction}>2. Escolha a opção PIX</Text>
        <Text style={styles.instruction}>3. Cole o código copiado</Text>
        <Text style={styles.instruction}>4. Confirme o pagamento</Text>
      </View>
    </View>

    {/* BottomSheet de Sucesso */}
    <BottomSheet
      visible={showSuccessSheet}
      onClose={() => setShowSuccessSheet(false)}
      title="Pagamento Confirmado! 🎉"
    >
      <View style={{ alignItems: 'center', marginBottom: 24 }}>
        <CheckCircle size={64} color="#10B981" style={{ marginBottom: 16 }} />
        <Text style={{ 
          fontSize: 16, 
          textAlign: 'center', 
          color: '#374151',
          marginBottom: 8
        }}>
          Seu pagamento PIX foi confirmado com sucesso!
        </Text>
        <Text style={{ 
          fontSize: 14, 
          textAlign: 'center', 
          color: '#6B7280'
        }}>
          Acompanhe o status do seu pedido na aba "Pedidos"
        </Text>
      </View>
      
      <AnimatedButton>
        <TouchableOpacity
          style={{
            backgroundColor: '#10B981',
            paddingVertical: 16,
            borderRadius: 12,
            alignItems: 'center'
          }}
          onPress={handlePaymentSuccess}
        >
          <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>
            Entendi
          </Text>
        </TouchableOpacity>
      </AnimatedButton>
    </BottomSheet>
    </SafeAreaView>
  );
};