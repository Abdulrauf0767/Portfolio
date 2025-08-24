import React from 'react';
import {
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  Email,
  Phone,
  LocationOn,
  GitHub,
} from '@mui/icons-material';

const Footer = () => {
  const navItems = ["Home", "Education", "Services", "Website", "Testimonials", "Contact"];

  return (
    <footer id='footer' className="w-full bg-black border-t border-[#7cc1b7] py-12 px-6">
      <div className="max-w-[92%] mx-auto flex flex-wrap md:flex-nowrap md:flex-row justify-between gap-12">
        
        {/* About */}
        <div className="md:w-1/4 text-white font-title">
          <h2 className="text-2xl mb-4 text-[#7cc1b7] font-bold">Abdul Rauf</h2>
          <p className="text-gray-300 leading-relaxed">
            Passionate frontend developer focused on creating beautiful, responsive web experiences.
            Reach out for collaborations or projects!
          </p>
        </div>

        {/* Navigation */}
        <div className="md:w-1/4 text-white font-title">
          <h3 className="text-xl mb-4 text-[#7cc1b7] font-semibold">Navigation</h3>
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item} className="cursor-pointer">
                <a
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => {
                    e.preventDefault();
                    const section = document.getElementById(item.toLowerCase());
                    if (section) {
                      section.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="hover:text-[#7cc1b7] transition-colors duration-300"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="md:w-1/4 text-white font-title">
          <h3 className="text-xl mb-4 text-[#7cc1b7] font-semibold">Contact</h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-gray-300">
              <LocationOn className="text-[#7cc1b7]" />
              <span>Multan, Pakistan</span>
            </li>
            <li className="flex items-center gap-3 text-gray-300">
              <Phone className="text-[#7cc1b7]" />
              <span>+92 309 4889630</span>
            </li>
            <li className="flex items-center gap-3 text-gray-300">
              <Email className="text-[#7cc1b7]" />
              <span>araof0530@gmail.com</span>
            </li>
          </ul>
        </div>

        {/* Social Icons */}
        <div className="md:w-1/4 flex md:flex-col md:gap-x-0 flex-wrap items-center md:items-start gap-x-10 text-white font-title">
          <h3 className="text-xl mb-4 text-[#7cc1b7] font-semibold mt-5 md:mt-0  ">Follow Me</h3>
          <div className="flex   gap-x-6 text-[#7cc1b7] text-3xl cursor-pointer">
            <a href="https://www.facebook.com/share/16sLrYFNbt/" target='main' aria-label="Facebook" className="hover:text-white transition-colors duration-300">
              <Facebook />
            </a>
            <a href="https://github.com/Abdulrauf0767" aria-label="Github" target='main' className="hover:text-white transition-colors duration-300">
              <GitHub />
            </a>
            <a target='main' href="https://www.instagram.com/rauf16476?igsh=cWVoNWRvdzl1aTZj" aria-label="Instagram" className="hover:text-white transition-colors duration-300">
              <Instagram />
            </a>
            <a target='main' href="https://www.linkedin.com/in/abdul-raof-raof-47574a361?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" aria-label="LinkedIn" className="hover:text-white transition-colors duration-300">
              <LinkedIn />
            </a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-12 text-center text-gray-400 text-sm font-title">
        © {new Date().getFullYear()} Abdul Rauf. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
