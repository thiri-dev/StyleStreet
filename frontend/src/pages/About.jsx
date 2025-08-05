import React from "react";
import { assets } from "../assets/frontend-assets/assets";
import Title from "../components/Title";
import OurNewsletter from "../components/OurNewsletter"

const About = () => {
  return (
    <div className="mx-2 sm:mx-3 md:mx-10 my-5">
      <div className="text-center  mb-10 md:mb-16">
        <div className="text-xl">
          <Title title1={"About"} title2={"Our Store"} />
        </div>
        <div className="flex flex-col md:flex-row mt-4 md:mt-10 gap-16">
          <img
            src={assets.about_us}
            className="w-[90%] md:w-[50%] m-auto"
            alt="Photo of our store"
          />
          <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-900 text-start font-light">
            <p>
              At StyleStreet, we believe that shopping should be an and
              enjoyable experience. Founded in 2021, our e-commerce platform was
              built with a passion for delivering high-quality products that
              blend style, functionality, and affordability.
            </p>
            <p>
              We’re more than just a store; we’re a community. By listening to
              our customers and staying ahead of trends, we continuously evolve
              to bring you innovative products that enhance your lifestyle.
            </p>
            <p className="font-semibold text-brand-500">Our Mission</p>
            <p>
              Our mission is simple: to make premium products accessible to
              everyone while fostering a positive impact on our community and
              the planet.
            </p>
          </div>
        </div>
      </div>
      <div className="text-xl py-4 mb-10">
        <Title title1={"Why"} title2={"Choose us"} />
        <div className="flex flex-col md:flex-row mt-5 sm:mt-8">
          <div className="flex flex-col border border-brand-400 gap-6 px-5 sm:px-8 py-10 sm:py-18">
            <b className="text-brand-500">
              Unbeatable Quality, Unmatched Service
            </b>
            <p className="text-gray-600">
              We handpick premium products and deliver them with a smile.
            </p>
          </div>
          <div className="flex flex-col border border-brand-400 gap-6 px-5 sm:px-8 py-10 sm:py-18">
            <b className="text-brand-500">Fast Shipping, Easy Returns</b>
            <p className="text-gray-600">
              Get your order quickly, hassle-free—no questions asked.
            </p>
          </div>
          <div className="flex flex-col border border-brand-400 gap-6 px-5 sm:px-8 py-10 sm:py-18">
            <b className="text-brand-500">Secure Shopping, Happy Customers</b>
            <p className="text-gray-600">
              Your safety is our priority, and your satisfaction is guaranteed.
            </p>
          </div>
        </div>
      </div>
      <OurNewsletter />
    </div>
  );
};

export default About;
