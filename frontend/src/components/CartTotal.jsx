import React, { useContext } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "./Title";

const CartTotal = () => {
  const { currency, delivery_fee, getCartTotal } = useContext(ShopContext);

  return (
    <div>
      <div className="text-xl sm:text-2xl my-5">
        <Title title1={"Total"} title2={"Amount"} />
      </div>
      <div className="flex flex-col gap-2 mt-2 text-sm">
        <div className="flex justify-between">
          <p>Subtotal</p>
          <p>{currency} {getCartTotal()}.00</p>
        </div>
        <hr />
        <div className="flex justify-between">
          <p>Shipping Fee</p>
          <p>{currency} {delivery_fee}.00</p>
        </div>
        <hr />
        <div className="flex justify-between">
          <b>Total</b>
          <b>{currency} {getCartTotal() === 0 ? 0 : getCartTotal() + delivery_fee}.00</b>
        </div>
      </div>
    </div>
  );
};

export default CartTotal;
