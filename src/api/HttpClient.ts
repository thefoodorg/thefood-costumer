import axios, { AxiosInstance, AxiosResponse } from "axios";
import AsyncStorage from '@react-native-async-storage/async-storage';
import env from "src/config/env";

class HttpClient {
  private client: AxiosInstance;

  constructor() {
    console.log(env.API_URL);
    this.client = axios.create({
      baseURL: env.API_URL,
      headers: {
        "Content-Type": "application/json",
      },
    });

    this.client.interceptors.request.use(
      async (config) => {
        try {
          const token = await AsyncStorage.getItem('@thefood:token');
          if (token) {
            config.headers.Authorization = `Bearer ${token}`;
          }
        } catch (error) {
          console.log("Erro ao recuperar token:", error);
        }
        return config;
      },
      (error) => {
        console.log("Erro no interceptor:", error);
        return Promise.reject(error);
      }
    );

    this.client.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401) {
          await AsyncStorage.multiRemove(['@thefood:token', '@thefood:user']);
          // Redirecionar para login se necessário
        }
        return Promise.reject(error);
      }
    );
  }

  public async post<T = any>(url: string, data?: any) {
    try {
      return await this.client.post<T>(url, data);
    } catch (error: AxiosResponse | unknown) {
      console.error("Erro na requisição:", error);
      throw error;
    }
  }

  public async get<T = any>(url: string) {
    try {
      const response = await this.client.get<T>(url);
      return response;
    } catch (error: AxiosResponse | unknown) {
      console.error("Erro na requisição:", error);
      throw error;
    }
  }
}

export default HttpClient;
