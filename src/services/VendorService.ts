import HttpClient from "@api/HttpClient";

export interface Vendor {
  id: number;
  name: string;
  description?: string;
  logo_url?: string;
  banner_url?: string;
  rating: number;
  address?: string;
  is_open: boolean;
  phone?: string;
  cuisine?: string;
  delivery_fee: number;
  delivery_time?: string;
  is_active: boolean;
  opening_time?: string;
  closing_time?: string;
  working_days?: string[];
}

export interface VendorStatus {
  is_open: boolean;
  opening_time?: string;
  closing_time?: string;
  next_opening?: string;
  message: string;
}

class VendorService {
  private http: HttpClient;

  constructor() {
    this.http = new HttpClient();
  }

  public async getAll(): Promise<Vendor[]> {
    try {
      const response = await this.http.get<Vendor[]>("/vendors");
      return response.data;
    } catch (error) {
      console.error("Erro ao buscar estabelecimentos:", error);
      throw error;
    }
  }

  public async getById(id: number): Promise<Vendor> {
    try {
      const response = await this.http.get<Vendor>(`/vendors/${id}`);
      return response.data;
    } catch (error) {
      console.error("Erro ao buscar estabelecimento:", error);
      throw error;
    }
  }

  public async getStatus(id: number): Promise<VendorStatus> {
    try {
      const response = await this.http.get<VendorStatus>(`/vendors/${id}/status`);
      return response.data;
    } catch (error) {
      console.error("Erro ao buscar status do estabelecimento:", error);
      throw error;
    }
  }
}

export default VendorService;