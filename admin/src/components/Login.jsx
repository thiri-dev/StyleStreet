import React, { useState } from "react";
import axios from 'axios'
import { backendUrl } from "../App";
import { toast } from "react-toastify";

const Login = ({ setToken }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();
      const response = await axios.post(backendUrl + '/api/user/admin', {email, password});
      if(response.data.success) {
        setToken(response.data.token);
      } else {
        toast.error(response.data.message);
      }

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
      <form
        onSubmit={onSubmitHandler}
        className="px-8 pb-8 rounded-lg shadow-lg bg-white"
      >
        <h2 className="text-lg sm:text-2xl lg:text-3xl text-center py-4 font-semibold text-brand-500">
          Admin Login
        </h2>

        <div className="mb-4 min-w-72">
          <p className="font-medium text-brand-500 mb-2">Email</p>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-2 py-1 border-2 border-brand-500 text-gray-600 focus:outline-none"
            placeholder="your@gmail.com"
            required
          />
        </div>

        <div className="mb-4 min-w-72">
          <p className="font-medium text-brand-500 mb-2">Password</p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-2 py-1 border-2 border-brand-500 text-gray-600  focus:outline-none"
            placeholder="Enter password"
            required
          />
        </div>

        <button className="px-6 py-2 bg-brand-400 text-white active:bg-brand-500 cursor-pointer rounded-full w-full text-lg">
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
