import { useState, useEffect } from "react";
import { DeliveryAddress } from "@models/delivery-address.model";
import { AddressService } from "@service/AddressService";
import { useAuth } from "@contexts/AuthContext";

export const useAddresses = () => {
  const { isLoggedIn } = useAuth();
  const [addresses, setAddresses] = useState<DeliveryAddress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAddresses = async () => {
    console.log('🔄 useAddresses: fetchAddresses chamado, isLoggedIn:', isLoggedIn);
    
    if (!isLoggedIn) {
      console.log('❌ useAddresses: Usuário não autenticado');
      setLoading(false);
      setError("Usuário não autenticado");
      return;
    }

    try {
      console.log('🔄 useAddresses: Iniciando busca de endereços...');
      setLoading(true);
      setError(null);
      const data = await AddressService.getAddresses();
      console.log('✅ useAddresses: Endereços carregados:', data.length);
      setAddresses(data);
    } catch (err) {
      console.error('❌ useAddresses: Erro ao carregar endereços:', err);
      setError("Erro ao carregar endereços");
    } finally {
      setLoading(false);
    }
  };

  const createAddress = async (address: any) => {
    try {
      const newAddress = await AddressService.createAddress(address);
      setAddresses((prev) => [...prev, newAddress]);
      return newAddress;
    } catch (err) {
      setError("Erro ao criar endereço");
      throw err;
    }
  };

  const deleteAddress = async (id: string) => {
    try {
      await AddressService.deleteAddress(id);
      setAddresses((prev) => prev.filter((addr) => addr.id !== id));
    } catch (err) {
      setError("Erro ao deletar endereço");
      throw err;
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      fetchAddresses();
    } else {
      setLoading(false);
    }
  }, [isLoggedIn]);

  return {
    addresses,
    loading,
    error,
    fetchAddresses,
    createAddress,
    deleteAddress,
  };
};
