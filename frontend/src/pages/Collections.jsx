import React, { useContext, useEffect, useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import Title from "../components/Title";
import { ShopContext } from "../context/ShopContext";
import ProductItems from "../components/ProductItems";

const Collections = () => {
  const { products, search, showSearch } = useContext(ShopContext);

  const [showfilterOptions, setShowFilterOptions] = useState(false);
  const [productCollections, setProductCollections] = useState([]);
  const [categories, setCategories] = useState([]);
  const [type, setType] = useState([]);
  const [sortProducts, setSortProducts] = useState("relavent");

  const toggleCategories = (e) => {
    if (categories.includes(e.target.value)) {
      setCategories((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setCategories((prev) => [...prev, e.target.value]);
    }
  };

  const toggleType = (e) => {
    if (type.includes(e.target.value)) {
      setType((prev) => prev.filter((item) => item !== e.target.value));
    } else {
      setType((prev) => [...prev, e.target.value]);
    }
  };

  const applyFilter = () => {
    console.log("Selected categories:", categories);
    console.log(
      "Product categories:",
      products.map((p) => p.category)
    );

    let productsCopy = products.slice();

    if (showSearch && search.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        item.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (categories.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        categories.includes(item.category)
      );
    }

    if (type.length > 0) {
      productsCopy = productsCopy.filter((item) =>
        type.includes(item.subCategory)
      );
    }
    setProductCollections(productsCopy);
  };

  const applySorting = () => {
    let filteredProductsCopy = productCollections.slice();

    switch (sortProducts) {
      case "low-high":
        setProductCollections(
          filteredProductsCopy.sort((a, b) => a.price - b.price)
        );
        break;

      case "high-low":
        setProductCollections(
          filteredProductsCopy.sort((a, b) => b.price - a.price)
        );
        break;

      default:
        applyFilter();
        break;
    }
  };

  useEffect(() => {
    applyFilter();
  }, [categories, type, search, showSearch, products]);

  useEffect(() => {
    applySorting();
  }, [sortProducts]);

  return (
    <div className="my-10 mx-5  lg:mx-10 flex flex-col md:flex-row gap-3 md:gap-15 lg:gap-20">
      {/* Filter Options Left side */}
      <div className="md:mt-10">
        <div className="flex flex-row gap-2 items-center mb-5">
          <h2 className="text-2xl hidden md:block font-semibold text-brand-500">
            Filter Options
          </h2>
          <h2 className="text-xl md:hidden md:text-2xl font-semibold text-brand-500">
            Filter Options
          </h2>
          <div className="md:hidden">
            {showfilterOptions ? (
              <ChevronUp
                onClick={() => setShowFilterOptions(false)}
                className="cursor-pointer w-6 h-6 text-brand-500"
              />
            ) : (
              <ChevronDown
                onClick={() => setShowFilterOptions(true)}
                className="cursor-pointer w-6 h-6 text-brand-500"
              />
            )}
          </div>
        </div>

        {/* categories filter */}
        <div
          className={`border-1 border-brand-400 px-5 py-3 max-w-60 mb-5 md:block ${
            showfilterOptions ? "" : "hidden"
          }`}
        >
          <h2 className="text-lg font-semibold mb-3 text-brand-500">
            Category
          </h2>
          <div className="flex flex-col gap-2 text-sm font-light ">
            <p>
              <input
                type="checkbox"
                value={"Woman"}
                onChange={(e) => toggleCategories(e)}
              />{" "}
              Women
            </p>
            <p>
              <input
                type="checkbox"
                value={"Men"}
                onChange={(e) => toggleCategories(e)}
              />{" "}
              Men
            </p>
            <p>
              <input
                type="checkbox"
                value={"Kids"}
                onChange={(e) => toggleCategories(e)}
              />{" "}
              Kids
            </p>
          </div>
        </div>

        {/* type filter */}
        <div
          className={`border-1 border-brand-400 px-5 py-3 max-w-60 mb-5 md:block ${
            showfilterOptions ? "" : "hidden"
          }`}
        >
          <h2 className="text-lg font-semibold mb-3 text-brand-500">Type</h2>
          <div className="flex flex-col gap-2 text-sm font-light ">
            <p>
              <input
                type="checkbox"
                value={"Topwear"}
                onChange={(e) => toggleType(e)}
              />{" "}
              Topwear
            </p>
            <p>
              <input
                type="checkbox"
                value={"Bottomwear"}
                onChange={(e) => toggleType(e)}
              />{" "}
              Bottomwear
            </p>
            <p>
              <input
                type="checkbox"
                value={"Winterwear"}
                onChange={(e) => toggleType(e)}
              />{" "}
              Winterwear
            </p>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div className="md:w-3/4">
        <div className="flex items-center justify-between ">
          <Title title1={"OUR"} title2={"COLLECTIONS"} />
          <select
            onChange={(e) => setSortProducts(e.target.value)}
            className="border-2 border-brand-400 text-sm px-2 md:px-3 md:py-2 outline-none cursor-pointer"
          >
            <option value="relavent">Sort by: Relavent</option>
            <option value="low-high">Sort by: Lowest Price</option>
            <option value="high-low">Sort by: Highest Price</option>
          </select>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 my-8 lg:my-10 md:mx-5">
          {productCollections.map((item, index) => (
            <ProductItems
              key={index}
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collections;
