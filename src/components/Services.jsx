import React from "react";
import { motion } from "framer-motion";

const servicesData = [
  "Frontend Development",
  "Backend Development",
  "Full Stack Web Development",
];

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.5
    }
  })
};

const Services = () => {
  return (
    <div id="services" className="w-full h-full bg-black py-12">
      <div className="w-[90%] mx-auto">
        <div className="w-full h-24 flex items-center justify-center mb-12">
          <h2 className="font-title text-4xl text-white font-bold">Services</h2>
        </div>

        <div className="flex justify-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 max-w-[900px] w-full">
            {servicesData.map((service, index) => (
              <motion.div
                key={index}
                className="bg-[#7cc1b7] text-black rounded-xl p-8 shadow-md hover:bg-gray-200 hover:text-black transition-all duration-300"
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                whileHover={{ scale: 1.05 }}
                custom={index}
              >
                <h3 className="text-2xl font-bold">{service}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
