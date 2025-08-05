import React from "react";
import Title from "../components/Title";
import { assets } from "../assets/frontend-assets/assets";
import { Mail, Phone, Clock } from "lucide-react";
import OurNewsletter from "../components/OurNewsletter";

const Contact = () => {
  return (
    <div className="mx-2 sm:mx-3 md:mx-10 my-5 text-center">
      <div className="text-xl my-5 md:my-8">
        <Title title1={"Contact"} title2={"Us"} />
      </div>
      <div className="flex flex-col md:flex-row gap-6">
        <img
          src={assets.contact_us}
          className="w-[90%] md:w-[50%] m-auto"
          alt="contact us photo"
        />
        <div className="flex flex-col justify-center items-start gap-6">
          <h2 className="text-xl text-brand-500 font-semibold">
            You tell us. We listen
          </h2>
          <div className="inline-flex gap-3 items-center">
            <Mail className="w-5 h-5 text-brand-500" />
            <p className="text-gray-600">info@example.com</p>
          </div>
          <div className="inline-flex gap-3 items-center">
            <Phone className="w-5 h-5 text-brand-500" />
            <p className="text-gray-600">1800 123 4567</p>
          </div>
          <div className="inline-flex gap-3 items-center">
            <Clock className="w-5 h-5 text-brand-500" />
            <p className="text-gray-600">
              Monday to Saturday - 9:00 am to 7:00 pm
            </p>
          </div>
          <div className="inline-flex gap-3 items-center">
            <Clock className="w-5 h-5 text-brand-500" />
            <p className="text-gray-600">Sunday - 10:00 am to 5:00 pm</p>
          </div>
          <h2 className="text-xl text-brand-500 font-semibold">
            Careers at StyleStreet
          </h2>
          <p className="text-gray-600">
            Learn more about or teams and job openings.
          </p>
          <button className="px-5 py-3 border border-brand-400 cursor-pointer hover:bg-brand-400 hover:text-white">
            Explore Jobs
          </button>
        </div>
      </div>
      <div className="mt-20 md:mt-25">
        <OurNewsletter />
      </div>
    </div>
  );
};

export default Contact;
