import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../context/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

const Login = () => {
  const [currentStatus, setCurrentStatus] = useState("Login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { token, setToken, navigate, backendUrl } = useContext(ShopContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    try {
      if (currentStatus === "Sign Up") {
        const response = await axios.post(backendUrl + "/api/user/register", {
          name,
          email,
          password,
        });

        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);
        } else {
          toast.error(response.data.message);
        }
      } else {
        const response = await axios.post(backendUrl + "/api/user/login", {
          email,
          password,
        });

        if (response.data.success) {
          setToken(response.data.token);
          localStorage.setItem("token", response.data.token);
        } else {
          toast.error(response.data.message);
        }
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if(token) {
      navigate('/');
    }
  }, [token]);

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col items-center w-[90%] sm:max-w-100 m-auto gap-4"
    >
      <div className="inline-flex items-center gap-2 mt-10 mb-2">
        <p className="font-semibold text-lg text-black sm:text-2xl">
          {currentStatus}
        </p>
        <hr className="border-none h-[3px] w-8 bg-brand-500" />
      </div>
      {currentStatus === "Login" ? (
        ""
      ) : (
        <input
          type="text"
          onChange={(e) => setName(e.target.value)}
          value={name}
          className="w-full px-3 py-2 border border-brand-500"
          placeholder="Name"
        />
      )}

      <input
        type="email"
        onChange={(e) => setEmail(e.target.value)}
        value={email}
        className="w-full px-3 py-2 border border-brand-500"
        placeholder="Email"
      />
      <input
        type="password"
        onChange={(e) => setPassword(e.target.value)}
        value={password}
        className="w-full px-3 py-2 border border-brand-500"
        placeholder="Password"
      />
      <div className="w-full flex justify-between text-sm">
        <p className="cursor-pointer hover:border-b">Forgot your password?</p>
        {currentStatus === "Login" ? (
          <p
            onClick={() => setCurrentStatus("Sign Up")}
            className="cursor-pointer hover:border-b"
          >
            Create account
          </p>
        ) : (
          <p
            onClick={() => setCurrentStatus("Login")}
            className="cursor-pointer hover:border-b"
          >
            Login
          </p>
        )}
      </div>
      <button className="px-3 py-1 bg-brand-400 text-white active:bg-brand-500 font-semibold cursor-pointer">
        {currentStatus === "Login" ? "Sign In" : "Sign Up"}
      </button>
    </form>
  );
};

export default Login;
