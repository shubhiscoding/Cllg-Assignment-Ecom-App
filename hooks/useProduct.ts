import { productsService } from '@/services/products';
import { Product } from '@/types';
import { useEffect, useState } from 'react';

interface UseProductReturn {
  product: Product | null;
  loading: boolean;
  error: string | null;
}

export const useProduct = (id: number): UseProductReturn => {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await productsService.fetchProductById(id);
        setProduct(data);
      } catch (err) {
        setError('Failed to load product. Please try again.');
        console.error('Error fetching product:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  return {
    product,
    loading,
    error,
  };
};
