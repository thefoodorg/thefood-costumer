import axios, { AxiosInstance, AxiosResponse } from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import env from "src/config/env";
import { STORAGE_KEYS } from "@constantes/storageKeys";

class HttpClient {
  private client: AxiosInstance;
  private isRefreshing = false;
  private failedQueue: any[] = [];

  constructor() {
    this.client = axios.create({
      baseURL: env.API_URL,
      timeout: 10000, // 10 segundos
      headers: {
        "Content-Type": "application/json",
      },
    });

    this.client.interceptors.request.use(
      async (config) => {
        try {
          const token = await AsyncStorage.getItem(STORAGE_KEYS.TOKEN);
          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
          }
        } catch (error) {
        }
        return config;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        const originalRequest = error.config;

        console.log("🔴 Erro na resposta:", error.response?.status);
        console.log("🔗 URL da requisição:", error.config?.url);
        console.log(
          "🔑 Token enviado:",
          error.config?.headers?.Authorization ? "SIM" : "NÃO"
        );

        if (error.response?.status === 404) {
          console.log(
            "❌ Endpoint não encontrado - Verifique se o servidor está rodando"
          );
        }

        if (error.response?.status === 401 && !originalRequest._retry) {
          console.log("🔄 Token expirado (401), iniciando refresh...");

          if (this.isRefreshing) {
            console.log("⏳ Já está renovando token, adicionando à fila...");
            // Se já está renovando, adiciona à fila
            return new Promise((resolve, reject) => {
              this.failedQueue.push({ resolve, reject });
            })
              .then((token) => {
                console.log("✅ Token renovado da fila, refazendo requisição");
                originalRequest.headers.Authorization = `Bearer ${token}`;
                return this.client(originalRequest);
              })
              .catch((err) => {
                console.log("❌ Erro ao processar fila:", err);
                return Promise.reject(err);
              });
          }

          originalRequest._retry = true;
          this.isRefreshing = true;

          try {
            console.log("🔍 Buscando refresh token...");
            const refreshToken = await AsyncStorage.getItem(
              STORAGE_KEYS.REFRESH_TOKEN
            );

            console.log(
              "🎫 Refresh token encontrado:",
              refreshToken ? "SIM" : "NÃO"
            );

            if (!refreshToken) {
              throw new Error("No refresh token");
            }

            console.log("📡 Chamando endpoint /auth/refresh...");
            // Chama endpoint de refresh
            const response = await axios.post(`${env.API_URL}/auth/refresh`, {
              refresh_token: refreshToken,
            });

            console.log("✅ Refresh bem-sucedido:", response.data);
            const { access_token, refresh_token: newRefreshToken } =
              response.data;

            console.log("💾 Salvando novos tokens...");
            // Salva novos tokens
            await AsyncStorage.setItem(STORAGE_KEYS.TOKEN, access_token);
            if (newRefreshToken) {
              await AsyncStorage.setItem(
                STORAGE_KEYS.REFRESH_TOKEN,
                newRefreshToken
              );
            }

            console.log("🔄 Processando fila de requisições...");
            // Processa fila de requisições que falharam
            this.processQueue(null, access_token);

            console.log("🔁 Refazendo requisição original...");
            // Refaz a requisição original
            originalRequest.headers.Authorization = `Bearer ${access_token}`;
            return this.client(originalRequest);
          } catch (refreshError) {
            console.log("❌ Erro no refresh:", refreshError);
            // Refresh falhou - fazer logout
            this.processQueue(refreshError, null);
            await AsyncStorage.multiRemove([
              STORAGE_KEYS.TOKEN,
              STORAGE_KEYS.USER,
              STORAGE_KEYS.REFRESH_TOKEN,
            ]);

            console.log("🚪 Token expirado, fazendo logout automático");

            return Promise.reject(refreshError);
          } finally {
            console.log("🏁 Finalizando processo de refresh");
            this.isRefreshing = false;
          }
        }

        return Promise.reject(error);
      }
    );
  }

  public async post<T = any>(url: string, data?: any) {
    try {
      return await this.client.post<T>(url, data);
    } catch (error: AxiosResponse | unknown) {
      throw error;
    }
  }

  public async get<T = any>(url: string) {
    try {
      const response = await this.client.get<T>(url);
      return response;
    } catch (error: AxiosResponse | unknown) {
      throw error;
    }
  }

  public async delete<T = any>(url: string) {
    try {
      const response = await this.client.delete<T>(url);
      return response;
    } catch (error: AxiosResponse | unknown) {
      throw error;
    }
  }

  public async patch<T = any>(url: string, data?: any) {
    try {
      const response = await this.client.patch<T>(url, data);
      return response;
    } catch (error: AxiosResponse | unknown) {
      throw error;
    }
  }

  private processQueue(error: any, token: string | null) {
    this.failedQueue.forEach(({ resolve, reject }) => {
      if (error) {
        reject(error);
      } else {
        resolve(token);
      }
    });

    this.failedQueue = [];
  }
}

export default HttpClient;
