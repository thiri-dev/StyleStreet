import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { Star } from "lucide-react";
import RelatedProducts from "../components/RelatedProducts";

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  const [ProductData, setProductData] = useState(false);
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");
  const maxStar = 4;

  const getProductData = async () => {
    products.map((item) => {
      if (item._id === productId) {
        setProductData(item);
        setImage(item.image[0]);
        return null;
      }
    });
  };

  useEffect(() => {
    getProductData();
  }, [productId]);

  return ProductData ? (
    <div className="border-t-2 border-brand-500 px-5 pt-10 transition-opacity ease-in duration-500 opacity-100">
      <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
        {/* Product Images */}
        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row sm:w-[50%]">
          <div className="flex sm:flex-col gap-1 overflow-x-auto sm:overflow-y-scroll justify-between">
            {ProductData.image.map((img, index) => (
              <img
                onClick={() => setImage(img)}
                key={index}
                src={img}
                alt="small product image"
                className="w-25 h-auto cursor-pointer"
              />
            ))}
          </div>
          <div className="w-full sm:w-[80%]">
            <img src={image} alt="big product image" />
          </div>
        </div>

        {/* Product descriptions */}
        <div className="flex-1 flex flex-col gap-2 mt-5">
          <h1 className="text-lg sm:text-xl md:text-2xl font-bold text-brand-500">
            {ProductData.name}
          </h1>
          <div className="flex gap-1 my-2 items-center">
            {[...Array(maxStar)].map((_, i) => (
              <Star
                key={i}
                size={16}
                className="text-orange-600"
                fill="#ff4122"
              />
            ))}
            <Star size={16} className="text-orange-600" />
            <p className="font-light">(122)</p>
          </div>
          <p className="text-lg sm:text-xl md:text-2xl font-bold mb-3">
            {currency}
            {ProductData.price}
          </p>
          <p className="text-sm text-brand-500 md:text-lg max-w-[450px]">
            {ProductData.description}
          </p>
          <div className="my-2 sm:my-4 md:my-8 flex flex-col gap-2">
            <p>Select Size</p>
            <div className="flex flex-row gap-2">
              {ProductData.sizes.map((item, index) => (
                <button
                  onClick={() => setSize(item)}
                  key={index}
                  className={`bg-brand-300 py-2 px-5 cursor-pointer ${
                    item === size ? "border-2 border-brand-500" : ""
                  } `}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
          <button onClick={() => addToCart(ProductData._id, size)} className="bg-brand-500 text-white px-3 py-3 w-30 font-semibold cursor-pointer active:bg-brand-400">
            Add to Cart
          </button>
        </div>
      </div>

      {/* below description and review session */}
      <div className="mt-20">
        <div className="flex">
          <p className="border border-brand-500 px-5 py-3 text-sm">
            Description
          </p>
          <p className="border border-brand-500 px-5 py-3 text-sm">
            Review (122)
          </p>
        </div>
        <div className="flex flex-col gap-4 border border-brand-500 px-6 py-6 text-sm text-brand-500">
          <p>
            {`${ProductData.description} This premium product is crafted with attention to detail and quality materials. Designed for both style and functionality, it offers exceptional value for your money.`}
          </p>

          <ul className="list-disc pl-5 space-y-2">
            <li>Made with high-quality, durable materials</li>
            <li>Easy to clean and maintain</li>
            <li>Designed for comfort and style</li>
            <li>Includes 1-year manufacturer warranty</li>
          </ul>
        </div>
      </div>

      {/* related products session */}
      <div>
        <RelatedProducts category={ProductData.category} subCategory={ProductData.subCategory} />
      </div>
    </div>
  ) : (
    <div className="opacity-0"></div>
  );
};

export default Product;
