import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import AuthService from "@service/AuthService";

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

export const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    isLoading: true,
    isAuthenticated: false,
  });

  const authService = new AuthService();

  useEffect(() => {
    loadStoredAuth();
  }, []);

  const loadStoredAuth = async () => {
    try {
      const [storedToken, storedUser] = await AsyncStorage.multiGet([
        "@thefood:token",
        "@thefood:user",
      ]);

      const token = storedToken[1];
      const user = storedUser[1] ? JSON.parse(storedUser[1]) : null;

      if (token && user) {
        setAuthState({
          user,
          token,
          isLoading: false,
          isAuthenticated: true,
        });
      } else {
        setAuthState((prev) => ({ ...prev, isLoading: false }));
      }
    } catch (error) {
      console.error("Erro ao carregar dados de autenticação:", error);
      setAuthState((prev) => ({ ...prev, isLoading: false }));
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const response = await authService.login(email, password);
      const { access_token, user } = response;

      await AsyncStorage.multiSet([
        ["@thefood:token", access_token],
        ["@thefood:user", JSON.stringify(user)],
      ]);

      setAuthState({
        user,
        token: access_token,
        isLoading: false,
        isAuthenticated: true,
      });

      return { success: true };
    } catch (error) {
      console.error("Erro no login:", error);
      return { success: false, error };
    }
  };

  const logout = async () => {
    try {
      await AsyncStorage.multiRemove(["@thefood:token", "@thefood:user"]);
      setAuthState({
        user: null,
        token: null,
        isLoading: false,
        isAuthenticated: false,
      });
    } catch (error) {
      console.error("Erro no logout:", error);
    }
  };

  const register = async (params: any) => {
    try {
      await authService.register(params);
      return { success: true };
    } catch (error) {
      console.error("Erro no registro:", error);
      return { success: false, error };
    }
  };

  return {
    ...authState,
    login,
    logout,
    register,
  };
};
