import { View, TouchableOpacity, Text, SafeAreaView } from "react-native";
import { useAuth } from "../../contexts/AuthContext";

const ProfileScreen = () => {
  const { logout } = useAuth();

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fff' }}>
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 }}>
        <TouchableOpacity 
          onPress={logout}
          style={{
            backgroundColor: '#FF6B35',
            paddingVertical: 16,
            paddingHorizontal: 32,
            borderRadius: 12,
          }}
        >
          <Text style={{ color: '#fff', fontSize: 16, fontWeight: '600' }}>
            Sair
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default ProfileScreen;