import HttpClient from "@api/HttpClient";

export interface Category {
  id: number;
  name: string;
  active: boolean;
  image_url?: string;
  vendors_id: number;
}

class CategoryService {
  private http: HttpClient;

  constructor() {
    this.http = new HttpClient();
  }

  public async getByVendor(vendorId: number): Promise<Category[]> {
    try {
      const response = await this.http.get<Category[]>(`/categories?vendor_id=${vendorId}`);
      return response.data;
    } catch (error) {
      console.error("Erro ao buscar categorias:", error);
      throw error;
    }
  }
}

export default CategoryService;