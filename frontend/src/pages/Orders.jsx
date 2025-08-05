import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import Title from "../components/Title";
import axios from "axios";

const Orders = () => {
  const { currency, token, backendUrl } = useContext(ShopContext);

  const [orderData, setOrderData] = useState([]);

  const fetchUserOrders = async () => {
    try {
      if (!token) {
        return null;
      }

      const response = await axios.post(
        backendUrl + "/api/order/userOrders",
        {},
        { headers: { token } }
      );


      if (response.data.success) {
        let allOrders = [];
        response.data.orders.forEach((order) => {
          order.items.forEach((item) => {
            allOrders.push({
              ...item,
              status: order.status,
              payment: order.payment,
              paymentMethod: order.paymentMethod,
              date: order.date,
            });
          });
        });
        setOrderData(allOrders.reverse());
      }

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUserOrders();
  }, [token]);

  return (
    <div className="my-5 mx-3 sm:mx-5 md:mx-15">
      <div>
        <Title title1={"Your"} title2={"Orders"} />
      </div>
      <div className="flex flex-col gap-3 mt-3 sm:mt-5">
        {orderData.map((item, index) => (
          <div
            key={index}
            className="flex flex-row gap-3 py-2 border-t border-brand-400 justify-between"
          >
            <div className="flex items-start gap-6 text-sm">
              <img
                src={item.image}
                alt="product image"
                className="w-10 sm:w-15"
              />
              <div>
                <p className="text-brand-500 text-sm md:text-lg">{item.name}</p>
                <div className="flex flex-row gap-1 sm:gap-2">
                  <p>
                    {currency}
                    {item.price}
                  </p>
                  <p>Quantity: {item.quantity}</p>
                  <p>Size: {item.size}</p>
                </div>
                <p>
                  Date: <span className="text-gray-500">{new Date(item.date).toLocaleDateString()}</span>
                </p>
                <p>Payment: {item.paymentMethod}</p>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-between gap-3">
              <div className="flex items-center gap-2">
                <p className="min-w-2 h-2 rounded-full bg-brand-400"></p>
                <p>{item.status}</p>
              </div>
              <button onClick={fetchUserOrders} className="px-1 cursor-pointer border border-brand-400">
                Track Order
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
