import React, { useContext, useEffect, useState } from "react";
import Title from "./Title";
import { ShopContext } from "../context/ShopContext";
import ProductItems from "./ProductItems";

const BestSeller = () => {
  const { products } = useContext(ShopContext);

  const [bestSeller, setBestSeller] = useState([]);

  useEffect(() => {
    const bestSellerProducts = products.filter((item) => (item.bestseller));
    setBestSeller(bestSellerProducts.slice(0, 5));
  }, [products])

  return (
    <div className="my-10 mx-8">
      <div className="text-center">
        <Title title1={"CROWD"} title2={" FAVORITES"} />
        <p className="text-gray-600 w-3/4 m-auto text-xs sm:text-sm md:text-base">
          The pieces everyone can't stop wearing—curated based on this month's
          top purchases. Limited stock on trending styles.{" "}
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 my-8 lg:my-10 md:mx-5">
        {bestSeller.map((item, index) => (
          <ProductItems key={index} id={item._id} image={item.image} name={item.name} price={item.price} />
        ))}
      </div>
    </div>
  );
};

export default BestSeller;
