import { useContext } from "react";
import { ShopContext } from "../ShopContext";
import { FilterSortComp } from "./FilterSortComp";
import { PriceFilter } from "./PriceFilter";

export const SortSection = () => {
  const { categories, handleCatChange, handleSortChange, minPrice, maxPrice, priceRange, handlePriceChange } = useContext(ShopContext);

  const sortOptions = [
 //   "Featured",
 //   "Best Selling",
    "Alphabetically, A-Z",
    "Alphabetically, Z-A",
    "Price, low to high",
    "Price, high to low",
  //  "Date, new to old",
  //  "Date, old to new",
  ];

  return (
    <div className="sort">
      <FilterSortComp
        onSelect={handleCatChange}
        label={"Filter by:"}
        listOfOptions={categories}
      />
      <FilterSortComp
        onSelect={handleSortChange}
        label={"Sort by:"}
        listOfOptions={sortOptions}
      />
      <PriceFilter
        min={minPrice}
        max={maxPrice}
        value={priceRange}
        onChange={handlePriceChange}
      />
    </div>
  );
};
