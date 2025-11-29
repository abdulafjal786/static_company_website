import React from 'react';

export const Status = () => {
  return (
    <section id="stats" className="stats section bg-gray-900 relative py-16 mb-5">
      <img
        src="https://themewagon.github.io/Append-New/assets/img/stats-bg.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        data-aos="fade-in"
        style={{opacity:"0.5"}}
      />

      <div className="container relative z-10 mx-auto px-4" data-aos="fade-up" data-aos-delay="100">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center text-white">
          
          {/* Stats Item 1 */}
          <div className="stats-item flex flex-col items-center justify-center w-full h-full">
            <span className="text-4xl font-bold" data-purecounter-start="0" data-purecounter-end="232" data-purecounter-duration="0">
              232
            </span>
            <p className="mt-2">Clients</p>
          </div>

          {/* Stats Item 2 */}
          <div className="stats-item flex flex-col items-center justify-center w-full h-full">
            <span className="text-4xl font-bold" data-purecounter-start="0" data-purecounter-end="521" data-purecounter-duration="0">
              521
            </span>
            <p className="mt-2">Projects</p>
          </div>

          {/* Stats Item 3 */}
          <div className="stats-item flex flex-col items-center justify-center w-full h-full">
            <span className="text-4xl font-bold" data-purecounter-start="0" data-purecounter-end="1453" data-purecounter-duration="0">
              1453
            </span>
            <p className="mt-2">Hours Of Support</p>
          </div>

          {/* Stats Item 4 */}
          <div className="stats-item flex flex-col items-center justify-center w-full h-full">
            <span className="text-4xl font-bold" data-purecounter-start="0" data-purecounter-end="32" data-purecounter-duration="0">
              32
            </span>
            <p className="mt-2">Workers</p>
          </div>

        </div>
      </div>
    </section>
  );
};





