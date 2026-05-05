import { useState } from "react";
import Slider from "rc-slider";
import "rc-slider/assets/index.css";

type PriceRange = [number, number];

const PriceFilter: React.FC = () => {
  const [price, setPrice] = useState<PriceRange>([0, 1000]);

  const handlePriceChange = (value: number | number[]) => {
    if (Array.isArray(value)) {
      setPrice([value[0], value[1]]);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert(`Selected Price Range: $${price[0]} - $${price[1]}`);
  };

  return (
    <div className="range-slider">
      <Slider
        range
        min={0}
        max={2000}
        value={price}
        onChange={handlePriceChange}
        allowCross={false}
      />

      <form onSubmit={handleSubmit}>
        <label htmlFor="price-range">Price:</label>
        <div className="input mb-10">
          <input
            type="text"
            id="price-range"
            className="property-amount"
            name="field-name"
            value={`$${price[0]} - $${price[1]}`}
            readOnly
          />
        </div>
        <input type="submit" value="Filter" />
      </form>
    </div>
  );
};

export default PriceFilter;
