import React, { useEffect, useState } from "react";
import { View, Text, BackHandler } from "react-native";
import {
  useNavigation,
  useRoute,
  useFocusEffect,
} from "@react-navigation/native";
import LottieView from "lottie-react-native";
import { AppRoutes, TabRoutes } from "@constantes/routes";
import { usePayment } from "@contexts/PaymentContext";
import { useOrders } from "@contexts/OrderContext";

import { styles } from "./styles";

export const PaymentProcessing = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { paymentData } = route.params as any;
  const { processPayment } = usePayment();
  const { updateOrderStatus } = useOrders();
  const [status, setStatus] = useState("processing");

  // Bloquear botão voltar durante processamento
  useFocusEffect(
    React.useCallback(() => {
      const onBackPress = () => {
        if (status === "processing") {
          return true; // Bloqueia o voltar
        }
        return false; // Permite voltar
      };

      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        onBackPress
      );
      return () => subscription.remove();
    }, [status])
  );

  useEffect(() => {
    const handlePayment = async () => {
      if (!paymentData) {
        console.error("PaymentData não fornecido");
        setStatus("error");
        return;
      }

      try {
        console.log("🔄 [PAYMENT PROCESSING] Processando pagamento:", JSON.stringify(paymentData, null, 2));
        console.log("🔄 [PAYMENT PROCESSING] Method:", paymentData.method);
        console.log("🔄 [PAYMENT PROCESSING] CreditCard:", paymentData.creditCard);
        console.log("🔄 [PAYMENT PROCESSING] CreditCardHolderInfo:", paymentData.creditCardHolderInfo);

        if (paymentData.method === "PIX") {
          // PIX - apenas criar pagamento, status permanece 'pending'
          const payment = await processPayment(paymentData);
          // Status será atualizado via webhook quando pagamento for confirmado
          setTimeout(() => {
            (navigation as any).reset({
              index: 0,
              routes: [{ name: AppRoutes.BOTTOM_TABS }],
            });
            setTimeout(() => {
              (navigation as any).navigate(AppRoutes.BOTTOM_TABS, {
                screen: TabRoutes.LIST_ORDER,
              });
            }, 100);
          }, 1000);
        } else {
          // Cartão/Dinheiro - processar normalmente
          const payment = await processPayment(paymentData);
          setStatus("approved");
          setTimeout(() => {
            (navigation as any).reset({
              index: 0,
              routes: [{ name: AppRoutes.BOTTOM_TABS }],
            });
            setTimeout(() => {
              (navigation as any).navigate(AppRoutes.BOTTOM_TABS, {
                screen: TabRoutes.LIST_ORDER,
              });
            }, 100);
          }, 2000);
        }
      } catch (error) {
        console.error("Erro ao processar pagamento:", error);
        setStatus("error");
        setTimeout(() => {
          (navigation as any).goBack();
        }, 2000);
      }
    };

    handlePayment();
  }, [paymentData, navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        {status === "processing" ? (
          <LottieView
            source={require("../../../assets/lottie/Prepare-food.json")}
            autoPlay
            loop
            style={styles.lottie}
          />
        ) : (
          <Text style={styles.icon}>✅</Text>
        )}

        <Text style={styles.title}>
          {status === "processing"
            ? paymentData?.method === "PIX"
              ? "Gerando PIX"
              : "Processando Pagamento"
            : "Pagamento Aprovado! 🎉"}
        </Text>

        <Text style={styles.description}>
          {status === "processing"
            ? paymentData?.method === "PIX"
              ? "Gerando código PIX para pagamento"
              : "Aguarde enquanto confirmamos seu pagamento"
            : "Seu pedido foi confirmado com sucesso!"}
        </Text>
      </View>
    </View>
  );
};
