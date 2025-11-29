import React from 'react';

// Importing Icons
import { BsBriefcase, BsCardChecklist, BsBinoculars } from "react-icons/bs";
import { HiOutlineChartBar } from "react-icons/hi2";
import { IoCalendarOutline } from "react-icons/io5";
import { GoSun } from "react-icons/go";

export const Service = () => {
  return (
    <section id="services" className="services section py-16">
      {/* Section Title */}
      <div className="container mx-auto text-center mb-12" data-aos="fade-up">
        <h2 className="text-3xl w-1/5 m-auto font-bold flex items-center ">
          <span className="flex-grow h-[3px] bg-deepPurple mr-4"></span>
          Services
          <span className="flex-grow h-[3px] bg-deepPurple ms-4"></span>
        </h2>
        <p className="text-gray-600 mt-4 font-bold">
        We offer a wide range of services tailored to meet your needs.
        </p>
      </div>

      <div className="w-11/12 mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {/* Service Item 1 */}
          <div className="flex flex-col" data-aos="fade-up" data-aos-delay="100">
            <div>
              <div className="flex items-center mr-4 mb-5">
                <span className="w-[5%] h-[3px] bg-deepPurple mr-2"></span>
                <span className="w-[90%] h-[3px] bg-gray-200"></span>
              </div>
            </div>
            <div className="service-item flex flex-col items-start">
              <div className="icon mr-4 text-3xl text-blue-500 flex-shrink-0 relative">
                <BsBriefcase size={50} className="z-50" />
                <span className="w-[30px] h-[30px] rounded-full absolute -bottom-[15px] -right-[15px] bg-[rgba(139,87,199,0.7)] transition-all duration-300"></span>
              </div>
              <div className="ms-5">
                <h4 className="text-xl font-semibold">
                  <a href="services-details.html" className="text-gray-700 hover:underline">Web Development</a>
                </h4>
                <p className="text-gray-600 mt-2">
                  Custom-built websites that deliver great user experiences.
                </p>
              </div>
            </div>
          </div>

          {/* Service Item 2 */}
          <div className="flex flex-col" data-aos="fade-up" data-aos-delay="100">
            <div>
              <div className="flex items-center mr-4 mb-5">
                <span className="w-[5%] h-[3px] bg-deepPurple mr-3"></span>
                <span className="w-[90%] h-[3px] bg-gray-200"></span>
              </div>
            </div>
            <div className="service-item flex items-start">
              <div className="icon mr-4 text-3xl text-blue-500 flex-shrink-0 relative">
                <BsCardChecklist size={50} className="z-50" />
                <span className="w-[30px] h-[30px] rounded-full absolute -bottom-[15px] -right-[15px] bg-[rgba(139,87,199,0.7)] transition-all duration-300"></span>
              </div>
              <div className="ms-5">
                <h4 className="text-xl font-semibold">
                  <a href="services-details.html" className="text-gray-700 hover:underline">Asset Management</a>
                </h4>
                <p className="text-gray-600 mt-2">
                  Digitization of all asset records for easy monitoring and retrieval.
                </p>
              </div>
            </div>
          </div>

          {/* Service Item 3 */}
          <div className="flex flex-col" data-aos="fade-up" data-aos-delay="100">
            <div>
              <div className="flex items-center mr-4 mb-5">
                <span className="w-[5%] h-[3px] bg-deepPurple mr-3"></span>
                <span className="w-[90%] h-[3px] bg-gray-200"></span>
              </div>
            </div>
            <div className="service-item flex items-start">
              <div className="icon mr-4 text-3xl text-blue-500 flex-shrink-0 relative">
                <HiOutlineChartBar size={50} className="z-50" />
                <span className="w-[30px] h-[30px] rounded-full absolute -bottom-[15px] -right-[15px] bg-[rgba(139,87,199,0.7)] transition-all duration-300"></span>
              </div>
              <div className="ms-5">
                <h4 className="text-xl font-semibold">
                  <a href="services-details.html" className="text-gray-700 hover:underline">Ticketing System</a>
                </h4>
                <p className="text-gray-600 mt-2">
                  Efficient ticket management for your business needs.
                </p>
              </div>
            </div>
          </div>

          {/* Service Item 4 */}
          <div className="flex flex-col" data-aos="fade-up" data-aos-delay="100">
            <div>
              <div className="flex items-center mr-4 mb-5">
                <span className="w-[5%] h-[3px] bg-deepPurple mr-3"></span>
                <span className="w-[90%] h-[3px] bg-gray-200"></span>
              </div>
            </div>
            <div className="service-item flex items-start">
              <div className="icon mr-4 text-3xl text-blue-500 flex-shrink-0 relative">
                <BsBinoculars size={50} className="z-50" />
                <span className="w-[30px] h-[30px] rounded-full absolute -bottom-[15px] -right-[15px] bg-[rgba(139,87,199,0.7)] transition-all duration-300"></span>
              </div>
              <div className="ms-5">
                <h4 className="text-xl font-semibold">
                  <a href="services-details.html" className="text-gray-700 hover:underline">QR Code Printing</a>
                </h4>
                <p className="text-gray-600 mt-2">
                  Leading barcode and QR code printing solutions for businesses.
                </p>
              </div>
            </div>
          </div>

          {/* Service Item 5 */}
          <div className="flex flex-col" data-aos="fade-up" data-aos-delay="100">
            <div>
              <div className="flex items-center mr-4 mb-5">
                <span className="w-[5%] h-[3px] bg-deepPurple mr-3"></span>
                <span className="w-[90%] h-[3px] bg-gray-200"></span>
              </div>
            </div>
            <div className="service-item flex items-start">
              <div className="icon mr-4 text-3xl text-blue-500 flex-shrink-0 relative">
                <GoSun size={50} className="z-50" />
                <span className="w-[30px] h-[30px] rounded-full absolute -bottom-[15px] -right-[15px] bg-[rgba(139,87,199,0.7)] transition-all duration-300"></span>
              </div>
              <div className="ms-5">
                <h4 className="text-xl font-semibold">
                  <a href="services-details.html" className="text-gray-700 hover:underline">API Integration</a>
                </h4>
                <p className="text-gray-600 mt-2">
                  Seamless API integration for business efficiency.
                </p>
              </div>
            </div>
          </div>

          {/* Service Item 6 */}
          {/* <div className="flex flex-col" data-aos="fade-up" data-aos-delay="100">
            <div>
              <div className="flex items-center mr-4 mb-5">
                <span className="w-[5%] h-[3px] bg-deepPurple mr-3"></span>
                <span className="w-[90%] h-[3px] bg-gray-200"></span>
              </div>
            </div>
            <div className="service-item flex items-start">
              <div className="icon mr-4 text-3xl text-blue-500 flex-shrink-0 relative">
                <IoCalendarOutline size={50} className="z-50" />
                <span className="w-[30px] h-[30px] rounded-full absolute -bottom-[15px] -right-[15px] bg-[rgba(139,87,199,0.7)] transition-all duration-300"></span>
              </div>
              <div className="ms-5">
                <h4 className="text-xl font-semibold">
                  <a href="services-details.html" className="text-gray-700 hover:underline">Calendar Integration</a>
                </h4>
                <p className="text-gray-600 mt-2">
                  Effective calendar solutions for time management.
                </p>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
};
