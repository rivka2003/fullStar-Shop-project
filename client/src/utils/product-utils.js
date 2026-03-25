// utils/product-utils.js

/*** Transforms raw product data based on filtering and sorting criteria.*/
export const transformProducts = (
  allData,
  { category, priceRange, sortMethod } = {},
) => {
  if (!allData || allData.length === 0) return [];

  const range = Array.isArray(priceRange) && priceRange.length === 2 ? priceRange : [0, Infinity];

  // 1. Filter by Category and Price
  const filtered = allData.filter((p) => {
    const matchesCategory = !category || category === "All Items" || p.category === category;
    const price = typeof p.price === "number" ? p.price : Number(p.price);
    const matchesPrice = !isNaN(price) && price >= range[0] && price <= range[1];
    return matchesCategory && matchesPrice;
  });

  // 2. Sort the filtered results using shared sorter
  return sortProducts(filtered, sortMethod);
};

export const sortProducts = (prods = [], sortMethod) => {
  if (!prods || prods.length === 0) return [];
  if (!Array.isArray(prods)) return prods;

  let result = [...prods];

  switch (sortMethod) {
    case "Alphabetically, A-Z":
      return result.sort((a, b) => a.title.localeCompare(b.title));
    case "Alphabetically, Z-A":
      return result.sort((a, b) => b.title.localeCompare(a.title));
    case "Price, low to high":
      return result.sort((a, b) => a.price - b.price);
    case "Price, high to low":
      return result.sort((a, b) => b.price - a.price);
    default:
      return prods;
  }
};
