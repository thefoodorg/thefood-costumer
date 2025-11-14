import HttpClient from "@api/HttpClient";

export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number | string;
  rating: number;
  cooking_time?: number;
  has_complement: boolean;
  is_available: boolean;
  public_cooking_time?: number;
  vendors_id: number;
  category_id?: number;
  images?: string[];
}

class ProductService {
  private http: HttpClient;

  constructor() {
    this.http = new HttpClient();
  }

  public async getByVendor(vendorId: number): Promise<Product[]> {
    try {
      const response = await this.http.get<Product[]>(`/products?vendor_id=${vendorId}`);
      return response.data;
    } catch (error) {
      console.error("Erro ao buscar produtos:", error);
      throw error;
    }
  }
}

export default ProductService;