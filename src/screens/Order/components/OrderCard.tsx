import AnimatedButton from "@components/AnimatedButton";
import { useTheme } from "@react-navigation/native";
import { FC, useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  Clipboard,
  Alert,
  ScrollView,
} from "react-native";
import { Phone, MessageSquare, Copy } from "lucide-react-native";
import { Order, OrderStatus, useOrders } from "../../../contexts/OrderContext";
import { useAuth } from "../../../contexts/AuthContext";
import { useSocket } from "../../../hooks/useSocket";
import { useNavigation } from "@react-navigation/native";
import { TabRoutes } from "../../../constants/routes";
import DeliveryMap from "../../../components/DeliveryMap";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
} from "react-native-reanimated";

interface Prop {
  order: Order;
  isfinished?: boolean;
}

const OrderCard: FC<Prop> = ({ order, isfinished }) => {
  const { colors } = useTheme();
  const { updateOrderStatus, updateOrderStatusImmediate } = useOrders();
  const { user } = useAuth();
  const navigation = useNavigation();
  const [timeLeft, setTimeLeft] = useState(0);

  // Animated values
  const progressWidth = useSharedValue(0);
  const stepScale = useSharedValue(1);

  // Socket.IO para atualizações em tempo real - não precisa fazer nada aqui
  // O OrderContext já gerencia as atualizações via socket
  const { joinOrderRoom, leaveOrderRoom } = useSocket({
    userId: user?.id.toString(),
    enabled: false, // Desabilitar aqui pois já está no OrderContext
  });

  // Usar método da classe Order
  const calculateTimeLeft = () => {
    return order.getPixTimeLeftInSeconds();
  };

  // Entrar na sala do pedido para receber atualizações via Socket.IO
  useEffect(() => {
    joinOrderRoom(parseInt(order.id));
    return () => leaveOrderRoom(parseInt(order.id));
  }, [order.id, joinOrderRoom, leaveOrderRoom]);

  // Calcular tempo inicial e atualizar a cada segundo APENAS para PIX pendente
  useEffect(() => {
    if (order.paymentMethod === "PIX" && order.status === "pending") {
      const initialTime = calculateTimeLeft();
      setTimeLeft(initialTime);
      
      // Só criar timer se realmente for PIX pendente
      const interval = setInterval(() => {
        const newTime = calculateTimeLeft();
        setTimeLeft(newTime);
        
        // Se tempo acabou, cancelar pedido
        if (newTime <= 0) {
          console.log(`⏰ PIX expirado - Cancelando pedido #${order.id}`);
          updateOrderStatusImmediate(order.id, "cancelled");
          clearInterval(interval);
        }
      }, 1000);
      
      return () => clearInterval(interval);
    }
    // Limpar timeLeft se não for PIX pendente
    else {
      setTimeLeft(0);
    }
  }, [order.id, order.paymentMethod, order.status]);

  // Usar método da classe Order
  const formatDate = () => {
    return order.getFormattedDate();
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const getPixProgress = () => {
    return (300 - timeLeft) / 300; // Progress de 0 a 1
  };

  const copyPixCode = () => {
    if (!order.pixCopyPaste) {
      Alert.alert("Erro", "Código PIX não disponível");
      return;
    }
    Clipboard.setString(order.pixCopyPaste);
    Alert.alert("Copiado!", "Código PIX copiado para a área de transferência");
  };

  // Usar método da classe Order
  const getStatusText = (status: string) => {
    return order.getStatusText();
  };

  const getProgressSteps = () => {
    const steps = ["pending", "paid", "confirmed", "preparing", "ready", "delivered"];
    const currentIndex = steps.indexOf(order.status);
    const statusMap = {
      pending: "Aguardando Pagamento",
      paid: "Pagamento Aprovado",
      confirmed: "Confirmado",
      preparing: "Em preparo",
      ready: "Saiu para entrega",
      delivered: "Entregue",
    };
    return steps.map((step, index) => ({
      step,
      completed: index <= currentIndex,
      label: statusMap[step as keyof typeof statusMap] || step,
    }));
  };

  // Animate progress when status changes
  useEffect(() => {
    const steps = ["pending", "paid", "confirmed", "preparing", "ready", "delivered"];
    const currentIndex = steps.indexOf(order.status);
    const progress = currentIndex >= 0 ? (currentIndex / (steps.length - 1)) * 100 : 0;

    progressWidth.value = withTiming(progress, { duration: 800 });
    stepScale.value = withSpring(1.1, { duration: 300 }, () => {
      stepScale.value = withSpring(1, { duration: 300 });
    });
  }, [order.status]);

  const animatedProgressStyle = useAnimatedStyle(() => ({
    width: `${progressWidth.value}%`,
  }));

  const animatedStepStyle = useAnimatedStyle(() => ({
    transform: [{ scale: stepScale.value }],
  }));

  return (
    <View
      style={{
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#E5E7EB",
        overflow: "hidden",
        marginBottom: 16,
      }}
    >
      {/* Header */}
      <View style={{ backgroundColor: "#F9FAFB", padding: 16 }}>
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Text style={{ fontSize: 14, fontWeight: "500" }}>#{order.id}</Text>
          <Text style={{ fontSize: 12, color: "#6B7280" }}>{formatDate()}</Text>
        </View>
        <View
          style={{ flexDirection: "row", alignItems: "center", marginTop: 8 }}
        >
          <View
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              overflow: "hidden",
            }}
          >
            <Image
              source={{ uri: order.image }}
              style={{ width: "100%", height: "100%" }}
            />
          </View>
          <View style={{ marginLeft: 12 }}>
            <Text style={{ fontSize: 16, fontWeight: "600" }}>
              {order.restaurant}
            </Text>
            <Text
              style={{ fontSize: 12, color: colors.primary, fontWeight: "500" }}
            >
              {getStatusText(order.status)}
            </Text>
          </View>
        </View>
      </View>

      {/* Content */}
      <View style={{ padding: 16, backgroundColor: "#FFFFFF" }}>
        {order.status === "cancelled" ? (
          /* Cancelled Order */
          <View style={{ alignItems: "center", paddingVertical: 20 }}>
            <Text style={{ fontSize: 48, marginBottom: 16 }}>❌</Text>
            <Text
              style={{
                fontSize: 18,
                fontWeight: "600",
                color: "#EF4444",
                marginBottom: 8,
                textAlign: "center",
              }}
            >
              Pedido Cancelado
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: "#6B7280",
                textAlign: "center",
                marginBottom: 16,
              }}
            >
              {order.paymentMethod === "PIX"
                ? "Pagamento PIX não foi realizado no prazo"
                : "Pedido foi cancelado"}
            </Text>
            <View
              style={{
                backgroundColor: "#FEE2E2",
                paddingHorizontal: 16,
                paddingVertical: 12,
                borderRadius: 8,
                width: "100%",
              }}
            >
              <Text
                style={{ fontSize: 12, color: "#DC2626", textAlign: "center" }}
              >
                ⚠️ Tempo para pagamento expirado
              </Text>
            </View>
          </View>
        ) : order.paymentMethod === "PIX" &&
          order.status === "pending" &&
          order.getPixTimeLeftInSeconds() > 0 ? (
          /* PIX Payment - Show Timer */
          <View style={{ paddingVertical: 20 }}>
            <Text
              style={{
                fontSize: 16,
                fontWeight: "600",
                color: colors.primary,
                marginBottom: 8,
                textAlign: "center",
              }}
            >
              Aguardando Pagamento PIX
            </Text>
            <Text
              style={{
                fontSize: 14,
                color: "#6B7280",
                textAlign: "center",
                marginBottom: 16,
              }}
            >
              Complete o pagamento PIX para confirmar seu pedido
            </Text>

            {/* Timer */}
            <View style={{ alignItems: "center", marginBottom: 16 }}>
              <Text
                style={{
                  fontSize: 18,
                  fontWeight: "600",
                  color: timeLeft <= 30 ? "#EF4444" : colors.primary,
                }}
              >
                {formatTime(timeLeft)}
              </Text>
              <Text style={{ fontSize: 12, color: "#6B7280" }}>
                tempo restante
              </Text>
            </View>

            {/* Progress Bar */}
            <View
              style={{
                height: 8,
                backgroundColor: "#F3F4F6",
                borderRadius: 4,
                overflow: "hidden",
                marginBottom: 16,
              }}
            >
              <View
                style={{
                  height: "100%",
                  width: `${getPixProgress() * 100}%`,
                  backgroundColor: timeLeft <= 30 ? "#EF4444" : colors.primary,
                  borderRadius: 4,
                }}
              />
            </View>

            {/* PIX Code */}
            <View
              style={{
                backgroundColor: "#F9FAFB",
                padding: 12,
                borderRadius: 8,
                marginBottom: 12,
              }}
            >
              <Text style={{ fontSize: 12, color: "#6B7280", marginBottom: 8 }}>
                Código PIX Copia e Cola
              </Text>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Text
                  style={{
                    fontSize: 10,
                    color: "#374151",
                    fontFamily: "monospace",
                    flex: 1,
                    marginRight: 8,
                  }}
                  numberOfLines={2}
                >
                  {order.pixCopyPaste || "Código PIX não disponível"}
                </Text>
                <TouchableOpacity
                  onPress={copyPixCode}
                  style={{
                    backgroundColor: colors.primary,
                    padding: 8,
                    borderRadius: 6,
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Copy size={14} color="#FFFFFF" />
                  <Text
                    style={{ color: "#FFFFFF", fontSize: 12, marginLeft: 4 }}
                  >
                    Copiar
                  </Text>
                </TouchableOpacity>
              </View>
            </View>

            {timeLeft === 0 ? (
              <View
                style={{
                  backgroundColor: "#FEE2E2",
                  paddingHorizontal: 12,
                  paddingVertical: 8,
                  borderRadius: 8,
                  marginTop: 8,
                }}
              >
                <Text
                  style={{
                    fontSize: 12,
                    color: "#DC2626",
                    textAlign: "center",
                  }}
                >
                  ❌ Tempo esgotado! Pedido cancelado por falta de pagamento.
                </Text>
              </View>
            ) : (
              timeLeft <= 30 && (
                <View
                  style={{
                    backgroundColor: "#FEE2E2",
                    paddingHorizontal: 12,
                    paddingVertical: 8,
                    borderRadius: 8,
                    marginTop: 8,
                  }}
                >
                  <Text
                    style={{
                      fontSize: 12,
                      color: "#DC2626",
                      textAlign: "center",
                    }}
                  >
                    ⚠️ Tempo quase esgotado! Complete o pagamento agora.
                  </Text>
                </View>
              )
            )}
          </View>
        ) : (
          /* Other Payments - Show Progress */
          <View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginBottom: 8,
              }}
            >
              <Text style={{ fontSize: 14, fontWeight: "500" }}>
                Progresso do pedido
              </Text>
              <Text style={{ fontSize: 12, color: "#6B7280" }}>
                Estimativa: {order.estimatedTime}
              </Text>
            </View>

            {/* Progress Bar */}
            <View style={{ marginTop: 24, marginBottom: 32 }}>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{
                  paddingHorizontal: 8,
                }}
              >
                <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", position: "relative" }}>
                  {/* Background line */}
                  <View
                    style={{
                      position: "absolute",
                      top: 10,
                      left: 40,
                      right: 40,
                      height: 3,
                      backgroundColor: "#E5E7EB",
                      borderRadius: 2,
                    }}
                  />
                  
                  {/* Progress line */}
                  <Animated.View
                    style={[
                      {
                        position: "absolute",
                        top: 10,
                        left: 40,
                        height: 3,
                        backgroundColor: colors.primary,
                        borderRadius: 2,
                      },
                      animatedProgressStyle,
                    ]}
                  />
                  
                  {getProgressSteps().map((step, index) => {
                    const steps = [
                      "pending",
                      "paid",
                      "confirmed",
                      "preparing",
                      "ready",
                      "delivered",
                    ];
                    const currentIndex = steps.indexOf(order.status);
                    const isCurrentStep = index === currentIndex;

                    return (
                      <View key={index} style={{ alignItems: "center", width: 80 }}>
                        <Animated.View
                          style={[
                            {
                              width: 20,
                              height: 20,
                              borderRadius: 10,
                              backgroundColor: (isCurrentStep || step.completed)
                                ? colors.primary
                                : "#E5E7EB",
                              borderWidth: isCurrentStep ? 2 : 0,
                              borderColor: colors.primary,
                            },
                            isCurrentStep ? animatedStepStyle : {},
                          ]}
                        >
                          {(step.completed) && (
                            <View
                              style={{
                                flex: 1,
                                justifyContent: "center",
                                alignItems: "center",
                              }}
                            >
                              <Text
                                style={{
                                  color: "#fff",
                                  fontSize: 12,
                                  fontWeight: "bold",
                                }}
                              >
                                ✓
                              </Text>
                            </View>
                          )}
                        </Animated.View>
                        <Text
                          style={{
                            fontSize: 9,
                            marginTop: 8,
                            textAlign: "center",
                            fontWeight: isCurrentStep ? "600" : "400",
                            color: isCurrentStep ? colors.primary : "#6B7280",
                            height: 24,
                            lineHeight: 12,
                          }}
                        >
                          {step.label}
                        </Text>
                      </View>
                    );
                  })}
                </View>
              </ScrollView>
            </View>

            {/* Delivery Map - Show when status is ready */}
            {order.status === "ready" && (
              <View className="mb-4">
                <DeliveryMap orderId={order.id} />
              </View>
            )}

            {/* Action Buttons - Only for non-PIX */}
            <View style={{ flexDirection: "row", gap: 12, marginBottom: 16 }}>
              <TouchableOpacity
                style={{
                  flex: 1,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  paddingVertical: 10,
                  backgroundColor: "#F3F4F6",
                  borderRadius: 8,
                }}
              >
                <Phone size={16} color="#374151" />
                <Text style={{ marginLeft: 8, color: "#374151" }}>Ligar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={{
                  flex: 1,
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "center",
                  paddingVertical: 10,
                  backgroundColor: colors.primary,
                  borderRadius: 8,
                }}
              >
                <MessageSquare size={16} color="#FFFFFF" />
                <Text style={{ marginLeft: 8, color: "#FFFFFF" }}>Chat</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Order Summary - Always show */}
        <View
          style={{
            paddingTop: 12,
            borderTopWidth: 1,
            borderTopColor: "#E5E7EB",
          }}
        >
          <Text style={{ fontSize: 14, fontWeight: "500", marginBottom: 8 }}>
            Resumo do pedido
          </Text>
          {order.items.map((item, idx) => (
            <Text key={idx} style={{ fontSize: 12, color: "#6B7280" }}>
              {item.quantity}x {item.name}
            </Text>
          ))}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
              marginTop: 12,
              paddingTop: 12,
              borderTopWidth: 1,
              borderTopColor: "#E5E7EB",
            }}
          >
            <Text style={{ fontSize: 14 }}>Total</Text>
            <Text style={{ fontWeight: "600" }}>
              {order.getFormattedTotal()}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default OrderCard;
