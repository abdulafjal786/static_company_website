import React from "react";

const Section = ({ title, description, imgSrc, imgAlt, reverse }) => (
  <div
    className={`flex flex-col ${
      reverse ? "lg:flex-row-reverse" : "lg:flex-row"
    } items-center gap-8 py-12`}
  >
    <div className="w-full lg:w-1/2 px-4 text-center lg:text-left">
      <h2 className="text-3xl font-bold mb-4">{title}</h2>
      <ul className="text-lg text-gray-700 space-y-2">
        {description.map((desc, idx) => (
          <li key={idx}>{desc}</li>
        ))}
      </ul>
    </div>
    <div className="w-full lg:w-1/2 px-4">
      <img
        src={imgSrc}
        alt={imgAlt}
        className="w-full h-auto max-h-96 rounded-lg shadow-lg object-cover"
      />
    </div>
  </div>
);

export const Service = () => {
  const sections = [
    {
      title: "Fixed Assets Management Software for Corporates and Manufacturing Companies",
      description: [
        "Digixpert offers Fixed Asset Tracking Software for corporates to manage and track assets efficiently.",
        "Keep a record of asset lifecycle events and ensure compliance with company policies.",
        "Reduce costs with enhanced asset utilization and avoid asset loss.",
        "Designed specifically for manufacturing and corporate needs.",
      ],
      imgSrc:
        "https://www.nitsotech.com/wp-content/uploads/NITSO-Fixed-Asset-Management-Software.png",
      imgAlt: "NITSO Fixed Asset Management Software",
    },
    {
      title: "Fixed Asset Management for Schools and Educational Institutions",
      description: [
        "Ideal for tracking and managing school equipment, labs, and other assets.",
        "Ensures accountability and efficient use of resources in educational settings.",
        "Provides a detailed record of assets for audits and reporting.",
        "Supports budgeting for new purchases by understanding asset usage patterns.",
      ],
      imgSrc:
      "https://www.nitsotech.com/wp-content/uploads/Fixed-Asset-Management-Software.png",
    imgAlt: "Fixed Asset Management for Schools",
    reverse: true,
  },
    {
      title: "Fixed Asset Management Software for Hospitals",
      description: [
        "Specialized for managing medical equipment and hospital inventory.",
        "Tracks equipment location, maintenance schedules, and usage history.",
        "Enhances efficiency and reduces downtime of critical assets.",
        "Ensures compliance with healthcare regulations.",
      ],
      imgSrc:
      "https://www.nitsotech.com/wp-content/uploads/Fixed-Asset-Management-Softwarefor-Hospital.png",
    imgAlt: "Hospital Asset Management",
  },
  ];

  return (
    <div id="main-content" className="">
      {/* Hero Section */}
      <section className="text-center bg-deepPurple text-white py-12 rounded-md mb-8 mt-[70px]">
        <h1 className="text-4xl font-bold mb-4">Service Qore Web</h1>
        <h2 className="text-2xl font-semibold mb-4">We Build Tools for the Web</h2>
        <p className="text-lg">We are unique and hard-working! We work for better products.</p>
        <a
          href="/contact"
          className="mt-6 inline-block bg-white text-purple-800 font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-gray-100"
        >
          Get in Touch
        </a>
      </section>

      {/* Content Sections */}
      <div className="w-11/12 mx-auto px-4">
        {sections.map((section, index) => (
          <Section key={index} {...section} />
        ))}
      </div>
    </div>
  );
};
