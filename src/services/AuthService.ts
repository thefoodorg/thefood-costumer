import HttpClient from "@api/HttpClient";
import { IParams } from "@screens/Register/hooks/useRegister";

class AuthService {
  private http: HttpClient;

  constructor() {
    this.http = new HttpClient();
  }

  public async login(email: string, password: string) {
    try {
      const response = await this.http.post("/auth/login", {
        email,
        password,
      });
      return response.data;
    } catch (error) {
      console.error("Erro no login:", error);
      throw error;
    }
  }
  public async register(params: IParams) {
    const { confirmPassword, ...newParams } = params;

    try {
      const response = await this.http.post("/auth/register", {
        ...newParams,
        role: "customer",
      });
      return response;
    } catch (error) {
      console.error("Erro no registro:", error);
      throw error;
    }
  }

  public async getProfile() {
    try {
      const response = await this.http.get("/auth/me");
      return response.data;
    } catch (error) {
      console.error("Erro ao buscar perfil:", error);
      throw error;
    }
  }
}

export default AuthService;
