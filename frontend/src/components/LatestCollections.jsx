import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";
import ProductItems from "./ProductItems";

const LatestCollections = () => {
  const { products } = useContext(ShopContext);
  const [latestProducts, setLatestProducts] = useState([]);

  useEffect(() => {
    setLatestProducts(products.slice(0, 10));
  }, []);

  return (
    <div className="my-20 mx-8">
      <div className="text-center">
        <Title title1={"OUR LATEST"} title2={"COLLECTIONS"} />
        <p className="text-gray-600 w-3/4 m-auto text-xs sm:text-sm md:text-base">
          Fresh from the atelier—meet your new season staples. Shop before pieces sell out.  
        </p>
      </div>

      {/* Rendering products */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 my-8 lg:my-10 md:mx-5">
        {latestProducts.map((item, index) => (
          <ProductItems key={index} id={item._id} image={item.image} name={item.name} price={item.price} />
        ))}
      </div>
    </div>
  );
};

export default LatestCollections;
