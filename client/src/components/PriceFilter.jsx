import { Slider } from "@mui/material";
import { useEffect } from "react";

export const PriceFilter = ({ min, max, value, onChange }) => {
  const getAriaValueText = (val) => `$${val}`;

  useEffect(() => {
    // כשה-min/max משתנים, אפסי את ה-value דרך onChange
    if (value[0] < min || value[1] > max) {
      onChange(null, [min, max]);
    }
  }, [min, max]);

  const displayMin = isNaN(value[0]) ? 0 : value[0];
  const displayMax = isNaN(value[1]) ? 1000 : value[1];

  return (
    <div className="price-filter">
      <label>Price Range</label>
      <p>${displayMin} - ${displayMax}</p>
      <Slider
        getAriaLabel={() => 'Price range'}
        value={value}
        onChange={onChange}
        valueLabelDisplay="auto"
        getAriaValueText={getAriaValueText}
        min={min}
        max={max}
        step={1}
      />
    </div>
  );
};