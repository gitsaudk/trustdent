import { useEffect, useState } from "react";
import { isAxiosError } from "axios";
import type { IApiResponse, IProduct, IProductQuery } from "@dentalbro/shared";
import { apiClient } from "../../../api/axiosClient";

export function useProducts(query: IProductQuery) {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => {
      setLoading(true);
      apiClient.get<IApiResponse<IProduct[]>>("/products", { params: query, signal: controller.signal })
        .then((response) => {
          setProducts(response.data.data);
          setError("");
        })
        .catch((requestError: unknown) => {
          if (controller.signal.aborted) return;
          const message = isAxiosError<{ message?: string }>(requestError)
            ? requestError.response?.data?.message
            : requestError instanceof Error ? requestError.message : undefined;
          setError(message || "Could not load products");
        })
        .finally(() => {
          if (!controller.signal.aborted) setLoading(false);
        });
    }, 200);
    return () => {
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [query.category, query.year, query.subCategory, query.search]);

  return { products, loading, error };
}
