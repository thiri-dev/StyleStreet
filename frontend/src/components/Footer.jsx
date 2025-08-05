import React from "react";
import logo from "../assets/frontend-assets/logo.svg";
import { Facebook, Twitter, Instagram, Youtube  } from 'lucide-react';

const Footer = () => {
  return (
    <div className="flex flex-col lg:flex-row bg-brand-300 py-8 px-8 lg:px-10 lg:py-10 mt-10 lg:mt-15 gap-10 lg:gap-15">
      <div>
        <div className="flex flex-row items-center gap-1 md:gap-2">
          <img src={logo} alt="logo image" />
          <p className="font-bold text-xl md:text-2xl ">StyleStreet</p>
        </div>
        <p className="font-semibold max-w-100 mt-3 md:mt-4 lg:mt-5 ">
          Fast shipping. Easy returns. Always stylish. Let's style the world,
          one outfit at a time
        </p>
        <div className="flex flex-row gap-3 pt-3 lg:pt-4">
          <Facebook />
          <Instagram />
          <Twitter />
          <Youtube />
        </div>
      </div>

      <div>
        <h2 className="font-semibold mb-3">Company</h2>
        <p>About Us</p>
        <p>Blog</p>
        <p>Contact Us</p>
        <p>Career</p>
      </div>

      <div>
        <h2 className="font-semibold mb-3">Customer Services</h2>
        <p>My Account</p>
        <p>Track Your Order</p>
        <p>Return</p>
        <p>FAQ</p>
      </div>

      <div>
        <h2 className="font-semibold mb-3">Our Information</h2>
        <p>Privacy</p>
        <p>User Term & Condition</p>
        <p>Return Policy</p>
      </div>

      <div>
        <h2 className="font-semibold mb-3">Contact Info</h2>
        <p>+0123-456-789 </p>
        <p>No.45, Hlaing Township, Yangon</p>
      </div>
    </div>
  );
};

export default Footer;
