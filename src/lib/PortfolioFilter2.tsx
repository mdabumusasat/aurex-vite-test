"use client";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import Product1 from "../assets/images/resource/products/1.jpg";
import Product2 from "../assets/images/resource/products/2.jpg";
import Product3 from "../assets/images/resource/products/3.jpg";
import Product4 from "../assets/images/resource/products/4.jpg";
import Product5 from "../assets/images/resource/products/5.jpg";
import Product6 from "../assets/images/resource/products/6.jpg";
import Product7 from "../assets/images/resource/products/7.jpg";
import Product8 from "../assets/images/resource/products/8.jpg";

// Define product type
type Product = {
  img: string;
  category: string;
  name: string;
};

// Product data
const products: Product[] = [
  { img: Product1, category: "cat-1", name: "Cyber" },
  { img: Product2, category: "cat-2", name: "Digital" },
  { img: Product3, category: "cat-3", name: "Software" },
  { img: Product4, category: "cat-4", name: "Technology" },
  { img: Product5, category: "cat-5", name: "Cyber" },
  { img: Product6, category: "cat-1", name: "Digital" },
  { img: Product7, category: "cat-2", name: "Software" },
  { img: Product8, category: "cat-3", name: "Technology" },
];

const PortfolioFilter1: React.FC = () => {
  const isotopeContainer = useRef<HTMLDivElement | null>(null);
  const [filterKey, setFilterKey] = useState<string>("*");
  const isotopeInstance = useRef<any>(null); // Use `any` if no types are available

  // Initialize Isotope dynamically on client
  useEffect(() => {
    let Isotope: any;

    const initIsotope = async () => {
      if (typeof window !== "undefined" && isotopeContainer.current) {
        const IsotopeModule = await import("isotope-layout");
        Isotope = IsotopeModule.default;
        isotopeInstance.current = new Isotope(isotopeContainer.current, {
          itemSelector: ".masonry-item",
          percentPosition: true,
          masonry: { columnWidth: ".masonry-item" },
          transitionDuration: "0.6s",
        });
      }
    };

    initIsotope();

    return () => {
      isotopeInstance.current?.destroy();
    };
  }, []);

  // Filter logic
  useEffect(() => {
    if (isotopeInstance.current) {
      isotopeInstance.current.arrange({
        filter: filterKey === "*" ? "*" : `.${filterKey}`,
      });
    }
  }, [filterKey]);

  const handleFilterKeyChange = (key: string) => setFilterKey(key);
  const activeBtn = (value: string) =>
    value === filterKey ? "filter active" : "filter";

  return (
    <>
      {/* Filter Buttons */}
      <div className="filters clearfix">
        <ul className="filter-tabs filter-btns clearfix">
          {[
            { key: "*", label: "All" },
            { key: "cat-1", label: "Cyber" },
            { key: "cat-2", label: "Digital" },
            { key: "cat-3", label: "Software" },
            { key: "cat-4", label: "Technology" },
            { key: "cat-5", label: "Development" },
          ].map((btn) => (
            <li
              key={btn.key}
              className={activeBtn(btn.key)}
              onClick={() => handleFilterKeyChange(btn.key)}
            >
              {btn.label}
            </li>
          ))}
        </ul>
      </div>

      {/* Product Grid */}
      <div className="items-container row" ref={isotopeContainer}>
        {products.map((product, index) => (
          <div
            key={index}
            className={`product-block masonry-item small-column all ${product.category} col-lg-4 col-md-6 mb-50`}
          >
            <div className="inner-box">
              <div className="image-box">
                <div className="image">
                  <Link to="/shop-product-details">
                    <img src={product.img} alt={`Product ${product.name}`} />
                  </Link>
                </div>
                <div className="icon-box">
                  <Link to="/shop-product-details" className="ui-btn">
                    <i className="fa fa-heart"></i>
                  </Link>
                  <Link to="/shop-cart" className="ui-btn">
                    <i className="fa fa-shopping-cart"></i>
                  </Link>
                </div>
              </div>
              <div className="content">
                <h4>
                  <Link to="/shop-product-details">
                    Product {index + 1}
                  </Link>
                </h4>
                <span className="price">${(20 + index * 8).toFixed(2)}</span>
                <span className="rating">
                  {[...Array(8)].map((_, i) => (
                    <i key={i} className="fa fa-star"></i>
                  ))}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default PortfolioFilter1;
