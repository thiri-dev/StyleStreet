import axios from "axios";
import React, { useEffect, useState } from "react";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";
import { Package } from "lucide-react";

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([]);

  const fetchAllOrders = async () => {
    if (!token) {
      console.log("No token found");
      return;
    }

    try {
      const response = await axios.post(
        backendUrl + "/api/order/list",
        {},
        { headers: { token } }
      );
      console.log(response.data);
      if (response.data.success) {
        setOrders(response.data.orders);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const statusHandler = async ( event, orderId ) => {
    try {
      const response = await axios.post(backendUrl + '/api/order/status', {orderId, status: event.target.value}, {headers: {token}});

      if(response.data.success) {
        await fetchAllOrders();
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  }

  useEffect(() => {
    fetchAllOrders();
  }, [token]);

  return (
  <div className="p-4 space-y-6">
    {orders?.map((order, index) => (
      <div
        key={index}
        className="border rounded-xl shadow-sm border-gray-200 p-4 flex flex-col lg:flex-row md:justify-between gap-6"
      >
        {/* Icon */}
        <div className="flex items-center">
          <Package className="w-8 h-8 text-brand-500" />
        </div>

        {/* Ordered Items */}
        <div className="flex-1 space-y-2">
          <h2 className="font-semibold text-gray-800">Ordered Items</h2>
          {order.items.map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <img
                src={item.image[0]}
                alt="item"
                className="w-10 h-10 object-cover rounded"
              />
              <p className="text-sm">{item.name}</p>
            </div>
          ))}
        </div>

        {/* Customer Info */}
        <div className="flex-1 space-y-1">
          <h2 className="font-semibold text-gray-800">Customer Details</h2>
          <p className="text-sm">
            <span className="font-medium">Name:</span> {order.address.firstName} {order.address.lastName}
          </p>
          <p className="text-sm"><span className="font-medium">Email:</span> {order.address.email}</p>
          <p className="text-sm">
            <span className="font-medium">Address:</span> {order.address.street}, {order.address.city}, {order.address.country}
          </p>
        </div>

        {/* Order Info */}
        <div className="flex-1 space-y-1">
          <h2 className="font-semibold text-gray-800">Order Info</h2>
          <p className="text-sm">Order ID: {order._id}</p>
          <p className="text-sm">Items: {order.items.length}</p>
          <p className="text-sm">Payment Method: {order.paymentMethod}</p>
          <p className="text-sm">Payment: {order.payment ? '✅ Done' : '❌ Pending'}</p>
          <p className="text-sm">Date: {new Date(order.date).toLocaleDateString()}</p>
        </div>

        {/* Total & Status */}
        <div className="flex flex-col justify-between gap-2">
          <p className="text-xl font-bold text-gray-900">{currency}{order.amount}</p>

          <select onChange={(event) => statusHandler(event, order._id)} className="border border-brand-500  cursor-pointer rounded-md p-2 text-sm" value={order.status}>
            <option value="Order Placed">Order Placed</option>
            <option value="Packing">Packing</option>
            <option value="Shipped">Shipped</option>
            <option value="Out for delivery">Out for delivery</option>
            <option value="Delivered">Delivered</option>
          </select>
        </div>
      </div>
    ))}
  </div>
);


};

export default Orders;
