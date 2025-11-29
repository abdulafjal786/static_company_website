import React, { useState, useEffect } from 'react';
// import Enquiry from '../mainservice/Enquiry';
// import { company namepng } from '../home/Images';

export const Navbar = () => {

  const data = [
    { title: 'Home', href: "/" },
    { title: 'About', href: "about" },
    { title: 'Service', href: 'service', },
    { title: 'Contact', href: 'contact', },
    { title: 'Career', href: 'career', },
    { title: 'Blog', href: 'blog', },
    { title: 'Team', href: 'team', }
    // 'Team'
  ]
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // const [isPopupOpen, setIsPopupOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);



  // const togglePopup = () => setIsPopupOpen(!isPopupOpen);

  const handleMenuToggle = () => setIsOpen(!isOpen);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-20 p-4 transition-colors duration-300 ${scrolled ? 'bg-white text-black shadow-lg' : 'bg-transparent text-black'
        }`}
    >
      <div className="container mx-auto flex justify-evenly items-center">
        {/* Logo */}
        <div className="cursor-pointer flex items-center space-x-2">
          <a href="/" onClick={closeMenu} className="flex items-center">
            {/* <img
              src={company namepng}
              alt="Logo"
              className="w-[150px] h-[50px] object-contain grayscale-0 "
            /> */}
            {/* <span className="font-bold text-xl text-black">CompanyName</span> */}
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden focus:outline-none"
          onClick={handleMenuToggle}
          aria-label="Toggle navigation menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d={isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16m-7 6h7'}
            ></path>
          </svg>
        </button>

        {/* Links */}
        <div
          className={`${isOpen ? 'block' : 'hidden'
            } absolute top-full left-0 w-full md:static md:flex md:w-auto bg-white md:bg-transparent shadow-md md:shadow-none md:space-x-6`}
        >
          <ul className="flex flex-col md:flex-row md:items-center md:space-y-0 text-center md:text-left space-y-4 md:space-y-0">
            {data.map((item) => (
              <li
                key={item}
                className="hover:bg-blue-700 hover:text-deepPurple rounded p-4 font-medium text-lg tracking-wide md:hover:bg-transparent"
              >
                <a
                  href={item.href}
                  onClick={closeMenu}
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
        </div>


        {/* Get Started Button */}
        <div className="hidden md:block">
          <button
            className="bg-deepPurple hover:bg-blue-800 text-white font-semibold py-2 px-4 rounded"
            // onClick={togglePopup}
          >
            Request Demo
          </button>
        </div>
      </div>

      {/* Popup */}
      {/* {isPopupOpen && <Enquiry setIsPopupOpen={setIsPopupOpen} />} */}
    </nav>
  );
};
