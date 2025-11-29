import React from 'react';
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from 'react-icons/fa';
// import { company namepng } from '../home/Images';

const Footer = () => {
  return (
    <footer id="footer" className="footer text-white relative  py-12 bg-deepPurple mt-5">

      {/* Footer Top */}
      <div className="w-11/12 mx-auto px-4 lg:px-8">
        <div className="flex flex-wrap gap-8 justify-between">

          {/* About Section */}
          <div className="w-full lg:w-1/5">
          <div className="w-2/3 m-auto">
                <div className="w-full h-36 rounded-full overflow-hidden  flex justify-center items-center">
                  {/* <img
                    src={company namepng}
                    alt=""
                    className="w-[200px] h-[120px] object-contain"
                  /> */}
                </div>
              </div>
            <p className="">
             company name Software Development Company Delivering Your Technology Transformation - Web Design ! Web Development
            </p>
            <div className="flex space-x-4 mt-4">
              {/* <a href="/" className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 hover:text-blue-700 mr-2.5 transition-all duration-300">
                <FaTwitter />
              </a> */}
              <a href="https://www.facebook.com/share/19paYizk6C/" className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 hover:text-blue-700 mr-2.5 transition-all duration-300" target='blank'>
                <FaFacebook />
              </a>
              <a href="https://www.instagram.com/company name/profilecard/?igsh=N243Y3V4NDNsdGFu" className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 hover:text-blue-700 mr-2.5 transition-all duration-300" target='blank'>
                <FaInstagram />
              </a>
              <a href="https://www.linkedin.com/in/company name-infotech-6592b333b?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app " className="flex items-center justify-center w-10 h-10 rounded-full border border-gray-300 hover:text-blue-700 mr-2.5 transition-all duration-300" target='blank'>
                <FaLinkedin />
              </a>
            </div>
          </div>

          {/* Useful Links */}
          <div className="w-full lg:w-1/5">
            <h4 className="text-lg font-semibold  mb-4">Useful Links</h4>
            <ul className="space-y-2">
              <li><a href="/" className="hover:text-blue-600">Home</a></li>
              <li><a href="/" className="hover:text-blue-600">About us</a></li>
              <li><a href="/" className="hover:text-blue-600">Services</a></li>
              <li><a href="/" className="hover:text-blue-600">Terms of service</a></li>
              <li><a href="/" className="hover:text-blue-600">Privacy policy</a></li>
            </ul>
          </div>

          {/* Our Services */}
          <div className="w-full lg:w-1/5">
            <h4 className="text-lg font-semibold  mb-4">Our Services</h4>
            <ul className="space-y-2 ">
              <li><a href="/" className="hover:text-blue-600">Web Design</a></li>
              <li><a href="/" className="hover:text-blue-600">Web Development</a></li>
              <li><a href="/" className="hover:text-blue-600">Product Management</a></li>
              <li><a href="/" className="hover:text-blue-600">Marketing</a></li>
              <li><a href="/" className="hover:text-blue-600">Graphic Design</a></li>
            </ul>
          </div>

          {/* Contact Us */}
          <div className="w-full lg:w-1/4 text-center lg:text-left">
            <h4 className="text-lg font-semibold  mb-4">Contact Us</h4>
            <p className="">H. No. 1/10243-A, 1st Floor Gali No-1,

              </p>
            <p className=""> West Gorakh Park, Shahdara, Delhi-110032</p>
            <p className="">India</p>
            <p className="mt-4 "><strong>Phone:</strong>+91 9205705795</p>
            <p className=""><strong>Email:</strong> abdulansari251298@gmail.com</p>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="container mx-auto px-4 lg:px-8 mt-8 text-center">
        <p className="">© <strong className="">Company name</strong> All Rights Reserved</p>
        <div className="">
          Designed by <a href="#" className=" hover:underline">Company name</a> Distributed by <a href="#" className=" hover:underline">Abdul</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
