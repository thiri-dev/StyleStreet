import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import AddProduct from "./pages/AddProduct";
import ListProducts from "./pages/ListProducts";
import Orders from "./pages/Orders";
import Navbar from "./components/Navbar";
import SideBar from "./components/SideBar";
import Login from "./components/Login";
import { ToastContainer } from "react-toastify";

export const backendUrl = import.meta.env.VITE_BACKEND_URL;
export const currency = '$';

const App = () => {
  const [token, setToken] = useState(localStorage.getItem('token') ? localStorage.getItem('token') : '');

  useEffect(() => {
    localStorage.setItem('token', token);
  }, [token]);

  

  return (
    <div className="min-h-screen">
      <ToastContainer />
      {token === "" ? (
        <Login setToken={setToken} />
      ) : (
        <>
          <Navbar setToken={setToken} />
          <hr className="text-brand-400" />
          <div className="flex w-full">
            <SideBar />
            <Routes>
              <Route path="/add" element={<AddProduct token={token} />} />
              <Route path="/list" element={<ListProducts token={token} />} />
              <Route path="/orders" element={<Orders token={token} />} />
            </Routes>
          </div>
        </>
      )}
    </div>
  );
};

export default App;
