"use client";

import { useState, useEffect, useCallback } from "react";
import { useLocale } from "next-intl";

export interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  sizes: string[];
  stock: number;
  createdAt: string;
  updatedAt: string;
}

interface UseProductsOptions {
  category?: string;
}

export function useProducts(options: UseProductsOptions = {}) {
  const locale = useLocale();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const params = new URLSearchParams();
      params.append("locale", locale);
      if (options.category) {
        params.append("category", options.category);
      }

      const response = await fetch(`/api/products?${params.toString()}`);
      const result = await response.json();

      if (!result.success) {
        throw new Error(result.error);
      }

      setProducts(result.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch products");
    } finally {
      setLoading(false);
    }
  }, [locale, options.category]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const createProduct = async (data: any) => {
    const response = await fetch("/api/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (result.success) {
      await fetchProducts();
    }
    return result;
  };

  const updateProduct = async (id: string, data: any) => {
    const response = await fetch(`/api/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (result.success) {
      await fetchProducts();
    }
    return result;
  };

  const deleteProduct = async (id: string) => {
    const response = await fetch(`/api/products/${id}`, {
      method: "DELETE",
    });
    const result = await response.json();
    if (result.success) {
      await fetchProducts();
    }
    return result;
  };

  return {
    products,
    loading,
    error,
    refetch: fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
  };
}

export function useProduct(id: string) {
  const locale = useLocale();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        setLoading(true);
        const response = await fetch(`/api/products/${id}?locale=${locale}`);
        const result = await response.json();

        if (!result.success) {
          throw new Error(result.error);
        }

        setProduct(result.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to fetch product");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, locale]);

  return { product, loading, error };
}
