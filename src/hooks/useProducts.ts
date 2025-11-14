import { useState, useEffect } from 'react';
import ProductService, { Product } from '@services/ProductService';

export const useProducts = (vendorId?: number) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const productService = new ProductService();

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = vendorId 
        ? await productService.getByVendor(vendorId)
        : await productService.getAll();
      setProducts(data);
    } catch (err) {
      setError('Erro ao carregar produtos');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const getProductById = async (id: number) => {
    try {
      return await productService.getById(id);
    } catch (err) {
      console.error('Erro ao buscar produto:', err);
      throw err;
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [vendorId]);

  return {
    products,
    loading,
    error,
    refetch: fetchProducts,
    getProductById,
  };
};