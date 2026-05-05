import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

// Import product images
import Product1 from "../assets/images/resource/products/1.jpg";
import Product2 from "../assets/images/resource/products/2.jpg";
import Product3 from "../assets/images/resource/products/3.jpg";
import Product4 from "../assets/images/resource/products/4.jpg";
import Product5 from "../assets/images/resource/products/5.jpg";
import Product6 from "../assets/images/resource/products/6.jpg";
import Product7 from "../assets/images/resource/products/7.jpg";
import Product8 from "../assets/images/resource/products/8.jpg";

// Type for Isotope instance
type IsotopeType = {
  arrange: (options: { filter: string }) => void;
};

const PortfolioFilter1: React.FC = () => {
  const isotopeContainer = useRef<HTMLDivElement | null>(null);
  const [filterKey, setFilterKey] = useState<string>("*");
  const [isotopeInstance, setIsotopeInstance] = useState<IsotopeType | null>(null);

  // Initialize Isotope on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      import("isotope-layout")
        .then(({ default: Isotope }) => {
          if (isotopeContainer.current) {
            const instance = new Isotope(isotopeContainer.current, {
              itemSelector: ".masonry-item",
              percentPosition: true,
              masonry: {
                columnWidth: ".masonry-item",
              },
              animationOptions: {
                duration: 750,
                easing: "linear",
                queue: false,
              },
            });
            setIsotopeInstance(instance);
          }
        })
        .catch((error) => {
          console.error("Failed to load Isotope:", error);
        });
    }
  }, []);

  // Update filter on change
  useEffect(() => {
    if (isotopeInstance) {
      isotopeInstance.arrange({
        filter: filterKey === "*" ? "*" : `.${filterKey}`,
      });
    }
  }, [filterKey, isotopeInstance]);

  const handleFilterKeyChange = (key: string) => () => {
    setFilterKey(key);
  };

  const activeBtn = (value: string) => (value === filterKey ? "filter active" : "filter");

  return (
    <>
      {/* Filter Tabs */}
      <div className="filters clearfix">
        <ul className="filter-tabs filter-btns clearfix">
          <li className={activeBtn("*")} onClick={handleFilterKeyChange("*")}>
            All
          </li>
          <li className={activeBtn("cat-1")} onClick={handleFilterKeyChange("cat-1")}>
            Cyber
          </li>
          <li className={activeBtn("cat-2")} onClick={handleFilterKeyChange("cat-2")}>
            Digital
          </li>
          <li className={activeBtn("cat-3")} onClick={handleFilterKeyChange("cat-3")}>
            Software
          </li>
          <li className={activeBtn("cat-4")} onClick={handleFilterKeyChange("cat-4")}>
            Technology
          </li>
          <li className={activeBtn("cat-5")} onClick={handleFilterKeyChange("cat-5")}>
            Development
          </li>
        </ul>
      </div>

      {/* Masonry Grid */}
      <div className="items-container row" ref={isotopeContainer}>
        {/* Product Blocks */}
        {[
          { img: Product1, name: "Show Piece", price: "$32.00", cats: "cat-2" },
          { img: Product2, name: "Leather Belt", price: "$52.00", cats: "cat-1 cat-2" },
          { img: Product3, name: "Sunglasses", price: "$42.00", cats: "cat-1 cat-2 cat-4" },
          { img: Product4, name: "Backpack", price: "$22.00", cats: "cat-1 cat-3" },
          { img: Product5, name: "Hand Watch", price: "$34.00", cats: "cat-1 cat-3 cat-5" },
          { img: Product6, name: "Party Bag", price: "$25.00", cats: "cat-2 cat-3 cat-4" },
          { img: Product7, name: "Coffee Mug", price: "$20.00", cats: "cat-1 cat-2 cat-5" },
          { img: Product8, name: "Smart Watch", price: "$40.00", cats: "cat-1 cat-4 cat-5" },
        ].map((product, index) => (
          <div
            key={index}
            className={`product-block masonry-item small-column all ${product.cats} col-lg-3 col-md-6 mb-30`}
          >
            <div className="inner-box">
              <div className="image-box">
                <div className="image">
                  <Link to="/shop-product-details">
                    <img src={product.img} alt={product.name} />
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
                  <Link to="/shop-product-details">{product.name}</Link>
                </h4>
                <span className="price">{product.price}</span>
                <span className="rating">
                  <i className="fa fa-star"></i>
                  <i className="fa fa-star"></i>
                  <i className="fa fa-star"></i>
                  <i className="fa fa-star"></i>
                  <i className="fa fa-star"></i>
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
