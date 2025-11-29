import React, { useEffect } from 'react';
import { FaBuilding, FaClipboard, FaCog, FaChartLine } from "react-icons/fa";
import AOS from 'aos';
import 'aos/dist/aos.css';

export const About = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <section id="about" className="about section bg-gray-100 py-12">
      <div className="w-11/12 mx-auto px-4" data-aos="fade-up" data-aos-delay="100">
        <div className="flex flex-col xl:flex-row items-center xl:items-start gap-8">

          {/* Content Section */}
          <div className="xl:w-5/12">
            <h3 className="text-sm font-semibold  p-2 w-1/4 text-center rounded-md text-white bg-deepPurple hover:bg-purple-600 hover:text-white">About Us</h3>
            <h2 className="text-2xl font-bold text-gray-900 mt-2 w-10/12">We offer free and reliable services</h2>
            <p className="text-gray-700 mt-4 w-10/12">
              We ensure that you are supported at every step. Experience the best services, free of complications and filled with solutions. 
            </p>
            <a href="/about" className="inline-flex items-center mt-6 text-blue-600 font-medium hover:underline">
              <span>Read More</span>
              <i className="bi bi-arrow-right ml-2"></i>
            </a>
          </div>

          {/* Icon Boxes Section */}
          <div className="xl:w-7/12 grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Icon Box 1 */}
            <div className="flex flex-col items-start bg-white p-6 shadow rounded-lg group" data-aos="fade-up" data-aos-delay="200">
              <div className="bg-purple-400 p-5 rounded-full flex items-center justify-center hover:bg-deepPurple group w-16 h-16 group-hover:bg-deepPurple">
                <FaBuilding className="text-4xl text-deepPurple group-hover:text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">Professional Growth</h3>
              <p className="text-gray-600 mt-2">
                Supporting your professional growth through reliable solutions tailored to your needs.
              </p>
            </div>

            {/* Icon Box 2 */}
            <div className="flex flex-col items-start bg-white p-6 shadow rounded-lg group" data-aos="fade-up" data-aos-delay="300">
            <div className="bg-purple-400 p-5 rounded-full flex items-center justify-center group-hover:bg-deepPurple hover:bg-deepPurple group w-16 h-16">
                <FaClipboard className="text-4xl text-deepPurple group-hover:text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">Planning Simplified</h3>
              <p className="text-gray-600 mt-2">
                Making complex planning tasks easier and more effective for you.
              </p>
            </div>

            {/* Icon Box 3 */}
            <div className="flex flex-col items-start bg-white p-6 shadow rounded-lg group" data-aos="fade-up" data-aos-delay="400">
            <div className="bg-purple-400 p-5 rounded-full flex items-center justify-center group-hover:bg-deepPurple hover:bg-deepPurple group w-16 h-16">
                <FaCog className="text-4xl text-deepPurple group-hover:text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">Innovative Solutions</h3>
              <p className="text-gray-600 mt-2">
                Innovative solutions that adapt to your changing needs and expectations.
              </p>
            </div>

            {/* Icon Box 4 */}
            <div className="flex flex-col items-start bg-white p-6 shadow rounded-lg group" data-aos="fade-up" data-aos-delay="500">
            <div className="bg-purple-400 p-5 rounded-full flex items-center justify-center group-hover:bg-deepPurple hover:bg-deepPurple group w-16 h-16">
                <FaChartLine className="text-4xl text-deepPurple group-hover:text-white" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">Business Growth</h3>
              <p className="text-gray-600 mt-2">
                Helping businesses grow through strategic and tailored approaches for success.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
