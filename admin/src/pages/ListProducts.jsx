import axios from "axios";
import React, { useEffect, useState } from "react";
import { backendUrl, currency } from "../App";
import { toast } from "react-toastify";
import { X } from 'lucide-react';

const ListProducts = ({ token }) => {
  const [productLists, setProductLists] = useState([]);

  const fetchProducts = async () => {
    try {
      const response = await axios.get(backendUrl + "/api/product/list");
      if (response.data.success) {
        setProductLists(response.data.products);
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const deleteProduct = async (id) => {
    try {
      const response = await axios.post(backendUrl + "/api/product/remove", {id}, {headers: {token}});

      if(response.data.success) {
        toast.success("Product removed successfully");
        await fetchProducts();
      } else {
        toast.error(response.data.message);
      }

    } catch (error) {
      console.log(error);
      toast.error('Fail to remove product');
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div className="p-5">
      <h2 className="text-lg sm:text-2xl font-bold text-brand-500 mb-4">
        All Products
      </h2>
      <div className="flex flex-col gap-3">
        <div className="hidden md:grid grid-cols-[2fr_3fr_2fr_1fr_1fr] items-center py-1 px-2  text-brand-500 mb-2">
          <b>Product Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Delete Product</b>
        </div>

        {productLists.map((item, index) => (
          <div key={index} className="grid grid-cols-[2fr_3fr_2fr_1fr_1fr]">
            <img src={item.image[0]} alt="product image" className="w-16 h-auto md:ml-4"/>
            <p className="mt-5">{item.name}</p>
            <p className="ml-1 mt-5">{item.category}</p>
            <p className="mt-5">
              {currency}
              {item.price}
            </p>
            <p className="ml-5 mt-5">
              <X onClick={() => deleteProduct(item._id)} className="w-6 h-6 cursor-pointer text-rose-700"  />
            </p>
          </div> 
        ))}
      </div>
    </div>
  );
};

export default ListProducts;
