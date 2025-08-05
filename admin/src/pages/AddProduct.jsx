import React, { useEffect, useState } from "react";
import { CloudUpload } from "lucide-react";
import axios from "axios";
import { backendUrl } from "../App";
import { toast } from "react-toastify";

const AddProduct = ({ token }) => {
  const [image1, setImage1] = useState(false);
  const [image2, setImage2] = useState(false);
  const [image3, setImage3] = useState(false);
  const [image4, setImage4] = useState(false);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("Men");
  const [subCategory, setSubCategory] = useState("Topwear");
  const [sizes, setSizes] = useState([]);
  const [bestseller, setBestseller] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const formData = new FormData();

      formData.append("name", name);
      formData.append("description", description);
      formData.append("price", price);
      formData.append("category", category);
      formData.append("subCategory", subCategory);
      formData.append("bestseller", bestseller);
      formData.append("sizes", JSON.stringify(sizes));

      image1 && formData.append("image1", image1);
      image2 && formData.append("image2", image2);
      image3 && formData.append("image3", image3);
      image4 && formData.append("image4", image4);

      console.log(token);

      const response = await axios.post(
        backendUrl + "/api/product/add",
        formData, {headers:{token}}
      );

      if(response.data.success) {
        toast.success("Product added successfully");
        setName('');
        setDescription('');
        setImage1(false);
        setImage2(false);
        setImage3(false);
        setImage4(false);
        setPrice('');
      } else {
        toast.error(response.data.message);
      }

    } catch (error) {
      console.log("Error adding product", error);
      toast.error(error.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 m-5">
      <h2 className="text-lg text-brand-500 font-semibold">Upload Image</h2>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        <label
          htmlFor="image1"
          className="aspect-square border border-brand-400 flex flex-col items-center justify-center gap-1 text-brand-500 p-2 rounded-sm cursor-pointer shadow-sm relative overflow-hidden"
        >
          {image1 ? (
            <img
              src={URL.createObjectURL(image1)}
              alt="image 1 preview"
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <>
              <p>Upload first image</p>
              <CloudUpload className="w-6 h-6" />
            </>
          )}

          <input
            type="file"
            id="image1"
            className="hidden"
            onChange={(e) => setImage1(e.target.files[0])}
          />
        </label>
        <label
          htmlFor="image2"
          className="aspect-square border border-brand-400 flex flex-col items-center justify-center gap-1 text-brand-500 p-2 rounded-sm cursor-pointer shadow-sm relative overflow-hidden"
        >
          {image2 ? (
            <img
              src={URL.createObjectURL(image2)}
              alt="image 1 preview"
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <>
              <p>Upload second image</p>
              <CloudUpload className="w-6 h-6" />
            </>
          )}
          <input
            type="file"
            id="image2"
            className="hidden"
            onChange={(e) => setImage2(e.target.files[0])}
          />
        </label>
        <label
          htmlFor="image3"
          className="aspect-square border border-brand-400 flex flex-col items-center justify-center gap-1 text-brand-500 p-2 rounded-sm cursor-pointer shadow-sm relative overflow-hidden"
        >
          {image3 ? (
            <img
              src={URL.createObjectURL(image3)}
              alt="image 1 preview"
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <>
              <p>Upload third image</p>
              <CloudUpload className="w-6 h-6" />
            </>
          )}
          <input
            type="file"
            id="image3"
            className="hidden"
            onChange={(e) => setImage3(e.target.files[0])}
          />
        </label>
        <label
          htmlFor="image4"
          className="aspect-square border border-brand-400 flex flex-col items-center justify-center gap-1 text-brand-500 p-2 rounded-sm cursor-pointer shadow-sm relative overflow-hidden"
        >
          {image4 ? (
            <img
              src={URL.createObjectURL(image4)}
              alt="image 1 preview"
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <>
              <p>Upload fourth image</p>
              <CloudUpload className="w-6 h-6" />
            </>
          )}
          <input
            type="file"
            id="image4"
            className="hidden"
            onChange={(e) => setImage4(e.target.files[0])}
          />
        </label>
      </div>{" "}
      <div className="flex flex-col gap-5 my-3">
        <div className="flex flex-col gap-2">
          <p className="text-lg text-brand-500 font-semibold">Product Name</p>
          <input
            type="text"
            onChange={(e) => setName(e.target.value)}
            value={name}
            placeholder="Enter product name"
            className="border-2 border-brand-400 px-2 py-1 w-full focus:outline-none rounded-sm"
          />
        </div>
        <div className="flex flex-col gap-2">
          <p className="text-lg text-brand-500 font-semibold">
            Product description
          </p>
          <textarea
            onChange={(e) => setDescription(e.target.value)}
            value={description}
            placeholder="Write content here"
            className="border-2 border-brand-400 rounded-sm px-2 py-1 w-full focus:outline-none"
          ></textarea>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        <div>
          <p className="text-lg text-brand-500 font-semibold pb-2">
            Product Category
          </p>
          <select
            onChange={(e) => setCategory(e.target.value)}
            className="text-brand-500 border-2 border-brand-400 rounded-sm focus:outline-none px-4 py-2"
          >
            <option value="Men">Men</option>
            <option value="Woman">Woman</option>
            <option value="Kids">Kids</option>
          </select>
        </div>
        <div>
          <p className="text-lg text-brand-500 font-semibold pb-2">
            Product Type
          </p>
          <select
            onChange={(e) => setSubCategory(e.target.value)}
            className="text-brand-500 rounded-sm border-2 border-brand-400 focus:outline-none px-4 py-2"
          >
            <option value="Topwear">Topwear</option>
            <option value="Bottomwear">BottomWear</option>
            <option value="Winterwear">Winterwear</option>
          </select>
        </div>
        <div>
          <p className="text-lg text-brand-500 font-semibold pb-2">
            Product Price
          </p>
          <input
            onChange={(e) => setPrice(e.target.value)}
            type="number"
            placeholder="20"
            className="border-2 rounded-sm border-brand-400 px-2 py-1 focus:outline-none"
          />
        </div>
      </div>
      <div className="flex flex-col gap-3 my-3">
        <h2 className="text-lg text-brand-500 font-semibold">Product Sizes</h2>
        <div className="flex flex-row gap-2">
          <div
            onClick={() =>
              setSizes((prev) =>
                prev.includes("S")
                  ? prev.filter((item) => item !== "S")
                  : [...prev, "S"]
              )
            }
            className={`bg-brand-300 px-3 py-1 cursor-pointer ${
              sizes.includes("S") ? "border-2 border-brand-400" : "border-none"
            }`}
          >
            <p>S</p>
          </div>

          <div
            onClick={() =>
              setSizes((prev) =>
                prev.includes("M")
                  ? prev.filter((item) => item !== "M")
                  : [...prev, "M"]
              )
            }
            className={`bg-brand-300 px-3 py-1 cursor-pointer ${
              sizes.includes("M") ? "border-2 border-brand-400" : "border-none"
            }`}
          >
            <p>M</p>
          </div>

          <div
            onClick={() =>
              setSizes((prev) =>
                prev.includes("L")
                  ? prev.filter((item) => item !== "L")
                  : [...prev, "L"]
              )
            }
            className={`bg-brand-300 px-3 py-1 cursor-pointer ${
              sizes.includes("L") ? "border-2 border-brand-400" : "border-none"
            }`}
          >
            <p>L</p>
          </div>

          <div
            onClick={() =>
              setSizes((prev) =>
                prev.includes("XL")
                  ? prev.filter((item) => item !== "XL")
                  : [...prev, "XL"]
              )
            }
            className={`bg-brand-300 px-3 py-1 cursor-pointer ${
              sizes.includes("XL") ? "border-2 border-brand-400" : "border-none"
            }`}
          >
            <p>XL</p>
          </div>

          <div
            onClick={() =>
              setSizes((prev) =>
                prev.includes("XXL")
                  ? prev.filter((item) => item !== "XXL")
                  : [...prev, "XXL"]
              )
            }
            className={`bg-brand-300 px-3 py-1 cursor-pointer ${
              sizes.includes("XXL")
                ? "border-2 border-brand-400"
                : "border-none"
            }`}
          >
            <p>XXL</p>
          </div>
        </div>
      </div>
      <div className="flex flex-row items-center gap-3">
        <input
          onChange={() => setBestseller((prev) => !prev)}
          checked={bestseller}
          type="checkbox"
          id="bestseller"
          className="w-4 h-4"
        />
        <label
          htmlFor="bestseller"
          className="text-brand-500 font-semibold text-lg"
        >
          Add to bestseller list
        </label>
      </div>
      <div>
        <button className="px-4 md:px-5 py-2 bg-brand-400 text-white font-semibold sm:text-lg text-sm rounded-full cursor-pointer active:bg-brand-500">
          Add Item
        </button>
      </div>
    </form>
  );
};

export default AddProduct;
