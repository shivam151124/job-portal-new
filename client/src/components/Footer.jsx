// import React from 'react'
// import { assets } from '../assets/assets'

// const Footer = () => {
//   return (
//     <div className='container px-4 2x1:px-20 mx-auto flex items-center justify-between gap-4 py-3 mt-20'>
//         <img width={160} src={assets.logo} alt='' />
//         <p className='flex-1 border-l border-gray-400 pl-4 text-sm text-gray-500 max-sm:hidden'>Copyright @ShivamBehera.dev | All right reserved.</p>
//         <div className='flex gap-2.5'>
//             <img width={38} className='h-5' src={assets.facebook_icon} alt='' />
//             <img width={38} className='h-5' src={assets.instagram_icon} alt='' />
//             <img width={38} className='h-5' src={assets.twitter_icon} alt='' />
//         </div>
//     </div>
//   )
// }

// export default Footer
import React from "react";
import { assets } from "../assets/assets";
import { useNavigate, useLocation } from "react-router-dom";

const Footer = () => {

  const navigate = useNavigate();
  const location = useLocation();

  const handleBrowseJobs = () => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document
          .getElementById("jobs-section")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document
        .getElementById("jobs-section")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-gradient-to-r from-blue-900 to-indigo-900 text-gray-200 mt-20">
      
      <div className="container px-6 xl:px-20 mx-auto py-14 grid grid-cols-1 md:grid-cols-3 gap-12">

        {/* Logo + About */}
        <div>
          <img
            onClick={() => {
              navigate("/");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            width={170}
            src={assets.logo}
            alt="logo"
            className="mb-5 brightness-200 cursor-pointer"
          />
          <p className="text-sm leading-6 text-gray-300">
            InsiderJobs is a modern job portal platform helping companies hire
            top talent and candidates find their dream jobs.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold text-xl mb-6">
            Quick Links
          </h3>

          <ul className="space-y-4 text-sm">
            <li
              onClick={() => {
                navigate("/");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="hover:text-white cursor-pointer transition"
            >
              Home
            </li>

            <li
              onClick={handleBrowseJobs}
              className="hover:text-white cursor-pointer transition"
            >
              Browse Jobs
            </li>

            <li className="text-gray-300">
              📞 +91 8591292793
            </li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-white font-semibold text-xl mb-6">
            Connect With Us
          </h3>

          {/* Icons */}
          <div className="flex gap-5 mb-4 items-center">

            <a 
              href="https://www.facebook.com/share/18AQRqC6ut/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                width={38}
                className="cursor-pointer hover:scale-110 transition duration-300"
                src={assets.facebook_icon}
                alt="facebook"
              />
            </a>

            <a 
              href="https://www.instagram.com/starx.innovations?igsh=OGl6YTcyYnZ0OHo1"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                width={38}
                className="cursor-pointer hover:scale-110 transition duration-300"
                src={assets.instagram_icon}
                alt="instagram"
              />
            </a>
            <a 
              href="https://x.com/starxinnovation"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                width={38}
                className="cursor-pointer hover:scale-110 transition duration-300"
                src={assets.twitter_icon}
                alt="twitter"
              />
            </a>

          </div>

          {/* Email BELOW icons */}
          <p className="text-sm text-gray-300 mt-2">
            📧 support@insiderjobs.com
          </p>

          <p className="text-sm text-gray-400 mt-3">
            Follow us on social media for latest job updates.
          </p>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-indigo-700 py-5 text-center text-sm text-gray-300">
        © {new Date().getFullYear()} InsiderJobs | All Rights Reserved.
      </div>

    </footer>
  );
};

export default Footer;