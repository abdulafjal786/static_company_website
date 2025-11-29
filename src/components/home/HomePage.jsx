import React from 'react';

export const HomePage = () => {
  return (
    <div id='home' className="relative h-[100vh] w-full overflow-hidden">
      <img
        src="https://themewagon.github.io/Append-New/assets/img/hero-bg.jpg"
        alt="Background"
        className="absolute top-0 left-0 w-full h-full object-cover"
      />
      {/* Content overlaid on the image */}
      <div className="relative z-10 flex items-center justify-center h-full text-white text-4xl font-bold">
        Welcome to My Website
      </div>
      {/* Optional overlay for a darker effect */}
      <div className="absolute top-0 left-0 w-full h-full bg-black opacity-40"></div>
    </div>
  );
};
