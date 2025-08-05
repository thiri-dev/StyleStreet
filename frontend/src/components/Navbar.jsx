import React, { useContext, useState } from "react";
import logo from "../assets/frontend-assets/logo.svg";
import { Link, NavLink } from "react-router-dom";
import {
  Search,
  UserRound,
  ShoppingCart,
  Menu,
  ChevronLeft,
} from "lucide-react";
import { ShopContext } from "../context/ShopContext";

const Navbar = () => {
  const [mobileVisible, setMobileVisible] = useState(false);
  const {
    setShowSearch,
    getCartCount,
    navigate,
    token,
    setToken,
    setCartItems,
  } = useContext(ShopContext);

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setCartItems({});
    navigate("login");
  };

  return (
    <div className="flex flex-row justify-between py-5 px-5">
      <Link to={"/"} className="flex flex-row items-center gap-1 md:gap-2">
        <img src={logo} alt="logo image" />
        <p className="font-bold text-xl md:text-2xl ">StyleStreet</p>
      </Link>

      <div className="hidden md:block">
        <ul className="flex flex-row items-center gap-3 mt-3">
          <NavLink to="/" className="font-semibold cursor-pointer">
            <p>Home</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden ml-3" />
          </NavLink>
          <NavLink to="/collections" className="font-semibold">
            <p>Collections</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden ml-5" />
          </NavLink>
          <NavLink to="/about" className="font-semibold">
            <p>About us</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden ml-5" />
          </NavLink>
          <NavLink to="/contact" className="font-semibold">
            <p>Contact us</p>
            <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden ml-5" />
          </NavLink>
        </ul>
      </div>

      <div className="flex items-center gap-3 ">
        <Link to={"collections"}>
          <Search
            onClick={() => setShowSearch(true)}
            className="cursor-pointer w-5 h-5"
          />
        </Link>

        <div className="group relative">
          <Link to={"/login"}>
            <UserRound
              onClick={() => (token ? null : navigate("/login"))}
              className="cursor-pointer w-5 h-5"
            />
          </Link>
          {token && (
            <div className="group-hover:block hidden absolute dropdown-menu right-0 pt-4">
              <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-700">
                <p className="cursor-pointer hover:text-black">My Profile</p>
                <p onClick={() => navigate('/orders')} className="cursor-pointer hover:text-black">Orders</p>
                <p onClick={logout} className="cursor-pointer hover:text-black">
                  Logout
                </p>
              </div>
            </div>
          )}
        </div>
        <Link to="/cart" className="relative">
          <ShoppingCart className="w-5 h-5 cursor-pointer" />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
            {getCartCount()}
          </span>
        </Link>
        <div>
          <Menu
            onClick={() => setMobileVisible(true)}
            className="w-5 h-5 cursor-pointer md:w-0"
          />
        </div>
      </div>

      {/* Slidebar for mobile screen */}
      <div
        className={`absolute top-0 right-0 bottom-0 overflow-hidden py-5  bg-white transition-all ${
          mobileVisible ? "w-full" : "w-0"
        } `}
      >
        <div className="flex flex-row gap-2 p-3 items-center">
          <ChevronLeft
            onClick={() => setMobileVisible(false)}
            className="cursor-pointer"
          />
          <p className="font-semibold text-xl">Back</p>
        </div>
        <div className="flex flex-col items-center justify-center py-3">
          <button className="w-full border-1 py-2 hover:bg-gray-900 hover:text-white">
            <NavLink onClick={() => setMobileVisible(false)} to="/">
              Home
            </NavLink>
          </button>
          <button className="w-full border-1 py-2 hover:bg-gray-900 hover:text-white">
            <NavLink onClick={() => setMobileVisible(false)} to="/collections">
              Collections
            </NavLink>
          </button>
          <button className="w-full border-1 py-2 hover:bg-gray-900 hover:text-white">
            <NavLink onClick={() => setMobileVisible(false)} to="/about">
              About us
            </NavLink>
          </button>
          <button className="w-full border-1 py-2 hover:bg-gray-900 hover:text-white">
            <NavLink onClick={() => setMobileVisible(false)} to="/contact">
              Contact us
            </NavLink>
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
