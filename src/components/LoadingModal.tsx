import React from "react";
import { Modal, View, StyleSheet, Text } from "react-native";
import LottieView from "lottie-react-native";

type Props = {
  visible: boolean;
  message?: string;
};

const LoadingModal: React.FC<Props> = ({
  visible,
  message = "Carregando...",
}) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      statusBarTranslucent={true}
    >
      <View style={styles.overlay}>
        <View style={styles.box}>
          <LottieView
            source={require("@assets/lottie/Loading.json")}
            autoPlay
            loop
            style={{ width: 200, height: 80 }}
          />
          <Text style={styles.text}>{message}</Text>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  box: {
    padding: 20,
    borderRadius: 16,
    backgroundColor: "rgba(0,0,0,0.7)",
    alignItems: "center",
  },
  text: {
    marginTop: 12,
    fontSize: 16,
    color: "#fff",
  },
});

export default LoadingModal;
