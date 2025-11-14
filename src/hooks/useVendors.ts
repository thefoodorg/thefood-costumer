import { useState, useEffect } from 'react';
import VendorService, { Vendor } from '@services/VendorService';

export const useVendors = () => {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const vendorService = new VendorService();

  const fetchVendors = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await vendorService.getAll();
      setVendors(data);
    } catch (err) {
      setError('Erro ao carregar estabelecimentos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getVendorById = async (id: number) => {
    try {
      return await vendorService.getById(id);
    } catch (err) {
      console.error('Erro ao buscar estabelecimento:', err);
      throw err;
    }
  };

  useEffect(() => {
    fetchVendors();
  }, []);

  return {
    vendors,
    loading,
    error,
    refetch: fetchVendors,
    getVendorById,
  };
};