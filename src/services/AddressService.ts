import HttpClient from '@api/HttpClient';
import { DeliveryAddress } from '@models/delivery-address.model';

export class AddressService {
  private static baseUrl = '/addresses';
  private static httpClient = new HttpClient();

  static async getAddresses(): Promise<DeliveryAddress[]> {
    try {
      console.log('📍 Buscando endereços...');
      const response = await this.httpClient.get(this.baseUrl);
      console.log('📍 Endereços recebidos:', response.data);
      
      const addresses = response.data.map((address: any) => new DeliveryAddress(
        address.id,
        address.title,
        address.street,
        address.number,
        address.complement || undefined,
        address.neighborhood,
        address.city,
        address.state,
        address.zip,
        address.lat || undefined,
        address.lng || undefined
      ));
      
      console.log('📍 Endereços mapeados:', addresses);
      return addresses;
    } catch (error) {
      console.error('❌ Erro ao buscar endereços:', error);
      throw error;
    }
  }

  static async createAddress(address: Omit<DeliveryAddress, 'id'>): Promise<DeliveryAddress> {
    try {
      const response = await this.httpClient.post(this.baseUrl, address);
      return new DeliveryAddress(
        response.data.id,
        response.data.title,
        response.data.street,
        response.data.number,
        response.data.complement || undefined,
        response.data.neighborhood,
        response.data.city,
        response.data.state,
        response.data.zip,
        response.data.lat || undefined,
        response.data.lng || undefined
      );
    } catch (error) {
      console.error('Erro ao criar endereço:', error);
      throw error;
    }
  }

  static async deleteAddress(id: string): Promise<void> {
    try {
      await this.httpClient.delete(`${this.baseUrl}/${id}`);
    } catch (error) {
      console.error('Erro ao deletar endereço:', error);
      throw error;
    }
  }
}