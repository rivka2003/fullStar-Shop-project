import { useQuery } from "@tanstack/react-query";
import { transformProducts } from "../utils/product-utils";
import { handleProducts } from "../api/products-functions";
import { ShopContext } from "../ShopContext";
import { useContext } from "react";

export const useProducts = () => {
  const {
    selectedCategory = "All Items",
    priceRange = [0, Infinity],
    sortBy = "Featured",
  } = useContext(ShopContext) || {};

  return useQuery({
    queryKey: ["all-products"],
    queryFn: async () => {
      const data = await handleProducts();
      return (data || []).map((p) => {
        const rawId = p?._id ?? p?.id;
        return {
          ...(p || {}),
          id: rawId !== undefined && rawId !== null ? String(rawId) : "",
        };
      });
    },
    select: (data) =>
      transformProducts(data, {
        category: selectedCategory,
        priceRange,
        sortMethod: sortBy,
      }),
    staleTime: 1000 * 60 * 5,
  });
};
