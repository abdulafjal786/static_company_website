import React from 'react';

export const Clients = () => {
  return (
    <section id="clients" className="py-12 bg-gray-100 overflow-hidden">
      <div className="w-11/12 mx-auto px-4">
        <div className="flex space-x-8 animate-scroll">
          {/* Original set of client logos */}
          <ClientLogos />
          {/* Duplicate set for seamless infinite scroll */}
          <ClientLogos />
        </div>
      </div>
    </section>
  );
};

const ClientLogos = () => (
  <>
    <div className="flex justify-center items-center min-w-[120px]">
      <img
        src="https://themewagon.github.io/Append-New/assets/img/clients/client-6.png"
        className="max-w-[120px] h-auto opacity-75 transition-opacity duration-300 grayscale-0"
        alt="Client 6"
      />
    </div>
    <div className="flex justify-center items-center min-w-[120px]">
      <img
        src="https://themewagon.github.io/Append-New/assets/img/clients/client-1.png"
        className="max-w-[120px] h-auto opacity-75 transition-opacity duration-300 grayscale-0"
        alt="Client 1"
      />
    </div>
    <div className="flex justify-center items-center min-w-[120px]">
      <img
        src="https://themewagon.github.io/Append-New/assets/img/clients/client-2.png"
        className="max-w-[120px] h-auto opacity-75 transition-opacity duration-300 grayscale-0"
        alt="Client 2"
      />
    </div>
    <div className="flex justify-center items-center min-w-[120px]">
      <img
        src="https://themewagon.github.io/Append-New/assets/img/clients/client-3.png"
        className="max-w-[120px] h-auto opacity-75 transition-opacity duration-300 grayscale-0"
        alt="Client 3"
      />
    </div>
    <div className="flex justify-center items-center min-w-[120px]">
      <img
        src="https://themewagon.github.io/Append-New/assets/img/clients/client-4.png"
        className="max-w-[120px] h-auto opacity-75 transition-opacity duration-300 grayscale-0"
        alt="Client 4"
      />
    </div>
    <div className="flex justify-center items-center min-w-[120px]">
      <img
        src="https://themewagon.github.io/Append-New/assets/img/clients/client-5.png"
        className="max-w-[120px] h-auto opacity-75 transition-opacity duration-300 grayscale-0"
        alt="Client 5"
      />
    </div>
  </>
);
