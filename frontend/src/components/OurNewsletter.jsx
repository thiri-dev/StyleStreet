import React from "react";
import { Mail } from "lucide-react";

const OurNewsletter = () => {

  const onSubmitFunction = (event) => {
    event.preventDefault();
  }

  return (
    <div className="text-center flex flex-col items-center justify-center my-5 lg:my-15">
      <div className="mb-8 md:mb-10 lg:mb-12">
        <p className="text-gray-700 mb-3 font-semibold">Our Newsletter</p>
        <h1 className="text-xl md:text-2xl lg:text-3xl max-w-2xl font-bold text-brand-500 mb-2">
          Subscribe to Our Newsletter to Get Updates to Our Latest Collection
        </h1>
        <p className="text-sm text-gray-600">
          Get 20% off on your first orfer just by subscribing to our newsletter
        </p>
      </div>

      <form className="w-full flex items-center justify-center gap-3" onSubmit={onSubmitFunction}>
        <input
          type="email"
          className="border-1 border-brand-400 py-3 px-5 md:px-6 lg:px-10 outline-none "
          placeholder="Enter Email Address"
        />
        <button className="bg-brand-400 text-white font-semibold py-3 px-5 cursor-pointer">
          Subscribe
        </button>
      </form>
    </div>
  );
};

export default OurNewsletter;
