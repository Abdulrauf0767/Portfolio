import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import image from "/images/WhatsApp Image 2025-04-06 at 11.11.45_c0670282.jpg";
import { Facebook } from "@mui/icons-material";
import { Link } from "react-router-dom";

const Hero = () => {
  const p = ["Web Developer", "Frontend Engineer", "React Specialist"];

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const wordVariants = {
    hidden: { x: -30, opacity: 0 },
    visible: { x: 0, opacity: 1 },
  };

  const handleClick = () => {
    window.open("https://mail.google.com/mail/?view=cm&to=araof0530@gmail.com", "_blank");
  };

  const [index, setIndex] = useState(0);
  const [words, setWords] = useState(p[0].split(""));

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % p.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    setWords(p[index].split(""));
  }, [index]);

  const socialLinks = [
    {
      icon: LinkedInIcon,
      url: "https://www.linkedin.com/in/abdul-raof-raof-47574a361?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    },
    {
      icon: GitHubIcon,
      url: "https://github.com/Abdulrauf0767",
    },
    {
      icon: InstagramIcon,
      url: "https://www.instagram.com/rauf16476?igsh=cWVoNWRvdzl1aTZj",
    },
    {
      icon: Facebook,
      url: "https://www.facebook.com/share/16sLrYFNbt/",
    },
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: false });

  return (
    <div id="home" className="w-full min-h-screen bg-black flex items-center py-20">
      <div className="w-[90%] mx-auto flex flex-col md:flex-row items-center md:items-start justify-between py-20">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full md:w-[50%] flex items-center justify-center mb-10 md:mb-0 order-1 md:order-2"
        >
          <div className="w-[300px] h-[300px] md:w-[400px] md:h-[400px] rounded-full border border-[#7cc1b7] shadow-lg shadow-[#7cc1b7] hover:shadow-[0px_0px_40px_15px_#7cc1b7] transition-shadow duration-300 p-3">
            <img
              src={image}
              alt="logo"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="w-full md:w-[40%] order-2 md:order-1"
        >
          <h2 className="flex text-shadow-lg items-center gap-x-2 text-3xl md:text-4xl font-title text-white mt-4 md:mt-20">
            Hi It's{" "}
            <p className="text-[#7cc1b7] text-shadow-lg">Abdul Rauf</p>
          </h2>

          <h3 className="text-2xl md:text-3xl font-title text-white mt-6 md:mt-8 flex items-center gap-x-2">
            I’m a{" "}
            <motion.span
              className="text-3xl md:text-4xl text-[#7cc1b7] text-shadow-glow flex"
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              key={index}
            >
              {words.map((char, i) => (
                <motion.span key={i} variants={wordVariants}>
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </motion.span>
          </h3>

          <p className="font-title text-white text-justify leading-6 text-xs sm:text-sm mt-4 md:mt-5">
            I'm Muhammad Daniyal, a passionate Full Stack Web Developer and current Project Manager leading a talented team of developers. I specialize in delivering A+ quality digital solutions tailored for your business needs.
            With expertise in a wide range of technologies including HTML, CSS, TailwindCSS, JavaScript, React, PHP Laravel, Python, Java, SQL, and database management, I bring a holistic approach to web and mobile development. My focus is always on building secure, scalable, and user-friendly systems that drive real results.

          </p>

          <div className="w-full flex items-center gap-x-6 mt-6">
            {socialLinks.map(({ icon: Icon, url }, idx) => (
              <a
                key={idx}
                href={url}
                target="main"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border-2 border-[#7cc1b7] p-1.5 text-[#7cc1b7] flex items-center justify-center hover:shadow-[0px_0px_5px_5px_#7cc1b7] transition-shadow duration-300 cursor-pointer"
              >
                <Icon className="bg-transparent" fontSize="medium" />
              </a>
            ))}
          </div>

          <div className="w-full flex flex-col sm:flex-row items-center gap-4 mt-6">
            <button
              type="button"
              className="w-full sm:w-[150px] h-10 rounded-3xl border border-[#7cc1b7] text-white hover:shadow-[0px_0px_5px_5px_#7cc1b7] transition-shadow duration-300"
            >
              Hire me
            </button>
            <button
              onClick={handleClick}
              type="button"
              className="w-full sm:w-[150px] h-10 rounded-3xl border border-[#7cc1b7] text-white hover:shadow-[0px_0px_5px_5px_#7cc1b7] transition-shadow duration-300"
            >
              Contact
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
