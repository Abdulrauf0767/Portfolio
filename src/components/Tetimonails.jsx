import React from 'react';
import { Star, StarBorder } from '@mui/icons-material';
import { motion } from 'framer-motion';

const Testimonials = () => {
  const data = [
    {
      img: '/images/mohamad-khosravi-ikjvPfC3pbI-unsplash.jpg',
      name: 'Sarah Johnson',
      rating: 5,
      review:
        'Working with this team was a truly amazing experience. From the first meeting to the final product, they demonstrated excellent communication, creativity, and technical skill. Every change I requested was handled quickly and accurately. They delivered a flawless product that has helped grow my business. I highly recommend them for any frontend or UX/UI project.',
    },
    {
      img: '/images/peter-van-eijk-eiDw0oX8YQQ-unsplash.jpg',
      name: 'Emily Davis',
      rating: 4,
      review:
        'I had a complex website idea and they brought it to life beautifully. The layout, responsiveness, and overall performance are outstanding. Even after delivery, they provided fantastic support. The team was reliable, respectful of deadlines, and incredibly talented.',
    },
    {
      img: '/images/redd-francisco-v6771a4avV4-unsplash.jpg',
      name: 'Olivia Smith',
      rating: 5,
      review:
        'This team exceeded my expectations on every level. They delivered a design that was not only visually appealing but also functionally seamless. They listened carefully to what I needed and brought new ideas to the table. Their design gave my brand a fresh and professional edge. Truly a great experience from start to finish!',
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.2,
        duration: 0.6,
        ease: 'easeOut',
      },
    }),
  };

  return (
    <div id='testimonials' className="w-full h-full bg-black py-12">
      <div className="w-[90%] mx-auto">
        <h2 className="text-white text-4xl font-bold text-center font-title mb-12">Testimonials</h2>

        <div className="flex flex-wrap justify-center gap-6">
          {data.map((item, index) => (
            <motion.div
              key={index}
              className="bg-black border border-[#7cc1b7] rounded-xl min-h-[450px] w-full sm:w-[80%] md:w-[60%] lg:w-[350px] p-6 flex flex-col items-center hover:scale-110 text-center text-white transition-all duration-300 transform  hover:shadow-[0_0_8px_8px_#7cc1b7]"
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              whileHover={{scale: 1.02}}
              custom={index}
            >
              <div className="w-24 h-24 rounded-full border-4 border-[#7cc1b7] mb-4 overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <h3 className="text-xl font-semibold mb-2 text-[#7cc1b7]">{item.name}</h3>
              <div className="flex mb-3 text-yellow-400">
                {Array.from({ length: 5 }).map((_, i) =>
                  i < item.rating ? (
                    <Star key={i} fontSize="small" />
                  ) : (
                    <StarBorder key={i} fontSize="small" />
                  )
                )}
              </div>
              <p className="text-sm leading-relaxed text-gray-300">
                {item.review}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
