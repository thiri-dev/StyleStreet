import React, { useContext, useState } from "react";
import Title from "../components/Title";
import CartTotal from "../components/CartTotal";
import { assets } from "../assets/frontend-assets/assets";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

const PlaceOrder = () => {
  const [select, setSelect] = useState("cod");
  const {
    navigate,
    backendUrl,
    token,
    cartItems,
    setCartItems,
    getCartTotal,
    delivery_fee,
    products,
  } = useContext(ShopContext);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipCode: "",
    country: "",
    phone: "",
  });

  const onChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      let orderItems = [];

      for (const items in cartItems) {
        for (const item in cartItems[items]) {
          if (cartItems[items][item] > 0) {
            const itemInfo = structuredClone(
              products.find((product) => product._id === items)
            );
            if (itemInfo) {
              itemInfo.size = item;
              itemInfo.quantity = cartItems[items][item];
              orderItems.push(itemInfo);
            }
          }
        }
      }

      let orderData = {
        address: formData,
        items: orderItems,
        amount: getCartTotal() + delivery_fee
      };

      switch (select) {
        //api for cod
        case "cod":
          const response = await axios.post(backendUrl + '/api/order/place', orderData, {headers: {token}});
          console.log(response.data);
          if (response.data.success) {
            setCartItems({});
            navigate("/orders");
          } else {
            toast.error(response.data.message);
          }
          break;

        case "stripe":
          const responseStripe = await axios.post(backendUrl + '/api/order/stripe', orderData, {headers: {token}});
          if(responseStripe.data.success) {
             window.location.replace(responseStripe.data.session_url);
          } else {
            toast.error(responseStripe.data.message);
          }
          break;

        default:
          break;
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col sm:flex-row justify-between gap-4 my-3 mx-2 sm:my-4 sm:mx-4 md:my-8 md:mx-16"
    >
      {/* Left Side */}
      <div className="flex flex-col gap-4 w-full sm:max-w-[480px]">
        <div className="text-lg sm:text-xl md:text-2xl">
          <Title title1={"Delivery"} title2={"Information"} />
        </div>
        <div className="flex gap-3">
          <input
            type="text"
            onChange={onChangeHandler}
            name="firstName"
            value={formData.firstName}
            className="border border-brand-300 rounded py-1.5 px-3 w-full"
            required
            placeholder="First Name"
          />
          <input
            type="text"
            onChange={onChangeHandler}
            name="lastName"
            value={formData.lastName}
            className="border border-brand-300 rounded py-1.5 px-3 w-full"
            required
            placeholder="Last Name"
          />
        </div>
        <input
          type="email"
          onChange={onChangeHandler}
          name="email"
          value={formData.email}
          className="border border-brand-300 rounded py-1.5 px-3 w-full"
          required
          placeholder="Email address"
        />
        <input
          type="text"
          onChange={onChangeHandler}
          name="street"
          value={formData.street}
          className="border border-brand-300 rounded py-1.5 px-3 w-full"
          required
          placeholder="Street"
        />
        <div className="flex gap-3">
          <input
            type="text"
            onChange={onChangeHandler}
            name="city"
            value={formData.city}
            className="border border-brand-300 rounded py-1.5 px-3 w-full"
            required
            placeholder="City"
          />
          <input
            type="text"
            onChange={onChangeHandler}
            name="state"
            value={formData.state}
            className="border border-brand-300 rounded py-1.5 px-3 w-full"
            required
            placeholder="State"
          />
        </div>
        <div className="flex gap-3">
          <input
            type="text"
            onChange={onChangeHandler}
            name="zipCode"
            value={formData.zipCode}
            className="border border-brand-300 rounded py-1.5 px-3 w-full"
            required
            placeholder="Zipcode"
          />
          <input
            type="text"
            onChange={onChangeHandler}
            name="country"
            value={formData.country}
            className="border border-brand-300 rounded py-1.5 px-3 w-full"
            required
            placeholder="Country"
          />
        </div>
        <input
          type="number"
          onChange={onChangeHandler}
          name="phone"
          value={formData.phone}
          className="border border-brand-300 rounded py-1.5 px-3 w-full"
          required
          placeholder="Phone"
        />
      </div>

      {/* Right sice */}
      <div className="mt-8">
        <div className="mt-8 min-w-80">
          <CartTotal />
        </div>
        <div className="mt-12">
          <Title title1={"Select"} title2={"Payment Method"} />
          <div className="flex gap-3 flex-col lg:flex-row mt-3">
            <div className="flex items-center gap-3 p-2 px-3 border border-brand-400 cursor-pointer">
              <p
                onClick={() => setSelect("stripe")}
                className={`min-w-3 h-3 border border-brand-500 rounded-full ${
                  select === "stripe" ? "bg-brand-400" : ""
                }`}
              ></p>
              <img
                src={assets.stripe_logo}
                className="w-12 h-auto"
                alt="stripe logo"
              />
            </div>
            
            <div className="flex items-center gap-3 p-2 px-3 border border-brand-400 cursor-pointer">
              <p
                onClick={() => setSelect("cod")}
                className={`min-w-3 h-3 border border-brand-500 rounded-full ${
                  select === "cod" ? "bg-brand-400" : ""
                }`}
              ></p>
              <p className="text-gray-600 text-sm font-medium">
                Cash on Delivery
              </p>
            </div>
          </div>
          <div className="w-full text-end mt-3">
            <button
              type="submit"
              className="text-white font-semibold mt-3 bg-brand-400 hover:bg-brand-500 px-2 py-1 cursor-pointer"
            >
              Place Your Order
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
