import React from "react";
import { Truck, CreditCard, Headset, icons } from "lucide-react";

const OurPolicy = () => {
  const policies = [
    {
      icon: <Truck className="w-10 h-10" />,
      title: "Free Shipping",
      description: "Free shipping for order above $180",
    },
    {
      icon: <CreditCard className="w-10 h-10" />,
      title: "Flexible Payment",
      description: "Multiple secure payment options",
    },
    {
      icon: <Headset className="w-10 h-10" />,
      title: "24x7 Support",
      description: "We support online all days.",
    },
  ];

  return (
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="grid grid-cols-2 md:flex md:flex-row gap-10 md:gap-12 lg:gap-14 justify-center">
        {policies.map((item, index) => (
          <div key={index} className="flex flex-col md:flex-row items-center text-center md:text-left gap-2 md:gap-4 lg:gap-5 rounded-lg shadow-xs hover:shadow-sm transition-all border border-brand-400 p-4 md:p-5">
            <div>{item.icon}</div>
            <div>
              <p className="text-lg font-bold text-brand-500">{item.title}</p>
              <p className="text-sm text-gray-700">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OurPolicy;
