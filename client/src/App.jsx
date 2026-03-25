// import { useRef } from "react";
import { useState, useMemo } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import "./App.css";
import { ShopContext } from "./ShopContext.js";
import AppRouter from "./Router.jsx";
import { handleProducts } from "./api/products-functions";
import { sortProducts } from "./utils/product-utils";

function App() {
  const [sortBy, setSortBy] = useState("Featured");
  const [selectedCategory, setSelectedCategory] = useState("All Items");
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const queryClient = useQueryClient();

  const { data: products = [], refetch } = useQuery({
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
  });

  const updateCartQuantity = (productId, delta) => {
    if (!productId || (delta !== 1 && delta !== -1)) return;

    if (delta === 1) {
      setIsCartOpen(true);
    }

    setCart((prevCart) => {
      const existing = prevCart.find((p) => p.id === productId);

      if (delta === 1) {
        if (existing) {
          return prevCart.map((p) =>
            p.id === productId ? { ...p, amount: p.amount + 1 } : p,
          );
        }

        const productToAdd = products.find((p) => p.id === productId);
        if (!productToAdd) return prevCart;

        return [...prevCart, { ...productToAdd, amount: 1 }];
      }

      if (!existing) return prevCart;

      if (existing.amount === 1) {
        return prevCart.filter((p) => p.id !== productId);
      }

      return prevCart.map((p) =>
        p.id === productId ? { ...p, amount: p.amount - 1 } : p,
      );
    });
  };

  const removeAllFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((p) => p.id !== productId));
  };

  // expose a setter that updates the react-query cache for `all-products` (used by Admin)
  const setProducts = (newListOrFn) => {
    queryClient.setQueryData(["all-products"], (old) => {
      if (typeof newListOrFn === "function") return newListOrFn(old || []);
      return newListOrFn;
    });
  };

  const handleCatChange = (category) => {
    setSelectedCategory(category);
  };

  const handlePriceChange = (event, newValue) => {
    if (
      Array.isArray(newValue) &&
      newValue.length === 2 &&
      !isNaN(newValue[0]) &&
      !isNaN(newValue[1])
    ) {
      setPriceRange(newValue);
    }
  };

  const filteredProducts = useMemo(() => {
    let filtered = products ?? [];
    if (selectedCategory !== "All Items") {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }
    return filtered.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1],
    );
  }, [products, selectedCategory, priceRange]);

  const categories = useMemo(() => {
    const cats = Array.from(
      new Set((products || []).map((p) => p.category).filter(Boolean)),
    );
    return cats.length ? ["All Items", ...cats] : [];
  }, [products]);

  const [minPrice, maxPrice] = useMemo(() => {
    const prices = (products || [])
      .map((p) => Number(p.price))
      .filter((n) => !Number.isNaN(n) && n > 0);
    const min = prices.length > 0 ? Math.min(...prices) : 0;
    const max = prices.length > 0 ? Math.max(...prices) : 1000;
    return [min, max];
  }, [products]);

  const getSortedProducts = (prods) => sortProducts(prods, sortBy);

  const displayedProducts = getSortedProducts(filteredProducts);

  // const inputRef = useRef(null);

  // const handleClick = () => {
  //   inputRef.current.focus();
  //   inputRef.current.style.background = "red";
  // };

  return (
    <ShopContext.Provider
      value={{
        allProducts: products,
        products: displayedProducts,
        setProducts,
        selectedCategory,
        sortBy,
        categories,
        handleCatChange,
        handleSortChange: setSortBy,
        minPrice,
        maxPrice,
        priceRange,
        handlePriceChange,
        cart,
        addToCart: (id) => updateCartQuantity(id, 1),
        removeFromCart: (id) => updateCartQuantity(id, -1),
        removeAllFromCart,
        isCartOpen,
        setIsCartOpen,
        reloadProducts: refetch,
      }}
    >
      <AppRouter />
    </ShopContext.Provider>
  );
}

export default App;
