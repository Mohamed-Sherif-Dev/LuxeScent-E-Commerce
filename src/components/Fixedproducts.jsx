import React from "react";
import { motion } from "framer-motion";
import image1 from "../assets/collections1.jpeg";
import image2 from "../assets/collections2.jpeg";
import image3 from "../assets/collections3.jpeg";
import image4 from "../assets/collections4.jpeg";

const Fixedproducts = () => {

    const Data = new Date();
  return (
    <section className="max-w-7xl mx-auto px-6 py-20 text-black">
      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className='text-3xl md:text-5xl font-bold tracking-wide text-center font-["Playfair_Display"]  mb-12'
      >
        Fixed <span className="text-yellow-400">Products</span>
      </motion.h2>

      <div className="h-full w-full border border-black/10 px-4 py-4 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <div className="border border-yellow-200 rounded-md">
          <img
            src={image1}
            alt=""
            className="w-[300px] h-[300px] object-cover p-2 rounded-lg hover:scale-105 duration-300 ease-in-out"
          />
            <hr  className="text-yellow-300 bg-yellow-300"/>
            <div className="p-2">
            <h2 className="text-4xl font-semibold text-yellow-300">Product Name</h2>
          <p className="text-xs text-gray-500 font-bold mt-1">
            Product Description
          </p>
          <span className="text-xl">
            {Data.getDate()}-{Data.getMonth()}-{Data.getFullYear()}
          </span>
            </div>
        </div>
        <div className="border border-yellow-200 rounded-md">
          <img
            src={image2}
            alt=""
            className="w-[300px] h-[300px] object-cover p-2 hover:scale-105 duration-300 ease-in-out"
          />
            <hr  className="text-yellow-300 bg-yellow-300"/>

            <div className="p-2">
            <h2 className="text-4xl font-semibold text-yellow-300">Product Name</h2>
          <p className="text-xs text-gray-500 font-bold mt-1">
            Product Description
          </p>
          <span className="text-xl">
            {Data.getDate()}-{Data.getMonth()}-{Data.getFullYear()}
          </span>
            </div>
        </div>


        <div className="border border-yellow-200 rounded-md">
          <img
            src={image3}
            alt=""
            className="w-[300px] h-[300px] object-cover p-2 hover:scale-105 duration-300 ease-in-out"
          />
          <hr  className="text-yellow-300"/>
            <div className="p-2">
            <h2 className="text-4xl font-semibold text-yellow-300">Product Name</h2>
          <p className="text-xs text-gray-500 font-bold mt-1">
            Product Description
          </p>
          <span className="text-xl">
            {Data.getDate()}-{Data.getMonth()}-{Data.getFullYear()}
          </span>
            </div>
        </div>

        <div className="border border-yellow-200 rounded-md">
          <img
            src={image4}
            alt=""
            className="w-[300px] h-[300px] object-cover p-2 hover:scale-105 duration-300 ease-in-out"
          />
          <hr  className="text-yellow-300"/>
            <div className="p-2">
            <h2 className="text-4xl font-semibold text-yellow-300">
              Product Name
            </h2>
          <p className="text-xs text-gray-500 font-bold mt-1">
            Product Description
          </p>
          <span className="text-xl">
            {Data.getDate()}-{Data.getMonth()}-{Data.getFullYear()}
          </span>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Fixedproducts;
