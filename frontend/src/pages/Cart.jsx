import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import { Trash2 } from "lucide-react";
import CartTotal from "../components/CartTotal";

const Cart = () => {
  const { products, currency, cartItems, updateCartQuantity, navigate } =
    useContext(ShopContext);
  const [cartData, setCartData] = useState([]);

  useEffect(() => {
    if (products.length > 0) {
      const tempData = [];
      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            tempData.push({
              _id: items,
              size: item,
              quantity: cartItems[items][item],
            });
          }
        }
      }
      setCartData(tempData);
    }
  }, [cartItems]);

  return (
    <div className="pt-10 mx-3 sm:mx-5">
      <div className="text-2xl my-5">
        <Title title1={"Your"} title2={"Cart"} />
      </div>
      <div>
        {cartData.map((item, index) => {
          const ProductData = products.find(
            (product) => product._id === item._id
          );

          return (
            <div
              key={index}
              className="py-4 border-t border-b border-brand-500 text-brand-500 items-center gap-4 my-2 sm:my-3"
            >
              <div className="flex gap-4 sm:gap-6">
                <div className="flex-shrink-0">
                  <img
                    src={ProductData.image[0]}
                    alt=""
                    className="w-16 sm:w-20"
                  />
                </div>

                <div className="flex-1 min-w-0 ">
                  <h3 className="font-medium text-sm sm:text-base md:text-lg mb-3">
                    {ProductData.name}
                  </h3>

                  <div className="flex flex-wrap items-center gap-2 mb-2 sm:mb-3">
                    <p className="text-gray-700 font-semibold">
                      {currency}
                      {ProductData.price}
                    </p>
                    <p className="px-2 sm:px-3 sm:py-1 bg-brand-300">
                      {item.size}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <input
                        onChange={(e) =>
                          e.target.value === "" || e.target.value === "0"
                            ? null
                            : updateCartQuantity(
                                item._id,
                                item.size,
                                Number(e.target.value)
                              )
                        }
                        type="number"
                        min={1}
                        defaultValue={item.quantity}
                        className="w-15 sm:w-20 py-2 border border-brand-300 rounded-md text-center focus:outline-none"
                      />
                    </div>
                    <Trash2
                      onClick={() => updateCartQuantity(item._id, item.size, 0)}
                      className="w-6 h-6 cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex justify-end my-20">
        <div className="w-full sm:w-[450px]">
          <CartTotal />
          <div className="w-full text-end">
            <button
              onClick={() => navigate("/place-order")}
              className="text-white font-semibold mt-3 bg-brand-400 hover:bg-brand-500 px-2 py-1 cursor-pointer"
            >
              Proceed to CheckOut
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
