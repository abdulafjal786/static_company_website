import React from 'react';

export const AboutUs = () => {
    return (
        <div id="main-content" className="">
            {/* Hero Section */}
            <section className="text-center bg-deepPurple text-white py-12 rounded-md mb-8 mt-[70px]">
                <h1 className="text-4xl font-bold mb-4">About Qore Web</h1>
                <h2 className="text-2xl font-semibold mb-4">We Build Tools for the Web</h2>
                <p className="text-lg">We are unique and hard-working! We work for better products.</p>
                <a
                    href="/contact"
                    className="mt-6 inline-block bg-white text-blue-500 font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-gray-100"
                >
                    Get in Touch
                </a>
            </section>

            {/* Why Choose Us Section */}
            <section className=" w-11/12 mx-auto mb-12">
                <h2 className="text-3xl font-bold text-center mb-8">Why Choose Us?</h2>
                <div className="flex flex-col md:flex-row items-center mb-8">
                    <div className="md:w-1/2 p-4">
                        <p className="text-gray-700 mb-4">
                            <strong>Qore Web Technologies</strong> We are a dynamic and innovative company that specializes in delivering top-tier solutions across web and app development, blockchain technology, gaming, and chatbot creation. With a deep understanding of the ever-changing digital landscape, our mission is to help businesses stay ahead of the curve and maintain a competitive edge in their industries.

                        </p>
                        {/* <p className="text-gray-700">
                            We specialize in HRMS, Payroll, Employee Screen Monitoring, and Fixed Asset Management Software
                            that is suitable for businesses of all sizes. Our HRMS software is a fully customizable, automated
                            application for the workforce and HR management, combining all aspects of HR in a single solution.
                        </p> */}
                    </div>
                    <div className="md:w-1/2 p-4">
                        <img
                            src="https://www.nitsotech.com/wp-content/uploads/NITSO-Fixed-Asset-Management-Software.png"
                            alt="Qore Web Human Resource Management Software"
                            className="rounded-md shadow-md"
                        />
                    </div>
                </div>

            </section>

            {/* Statistics Section */}
            <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12 text-center w-11/12 mx-auto">
                {[
                    { value: '60', label: 'Team Members' },
                    { value: '1000+', label: 'Customers' },
                    { value: '5', label: 'Products' },
                    { value: '12', label: 'Years in Business' },
                ].map((stat, index) => (
                    <div key={index} className="bg-gray-100 p-6 rounded-lg shadow-md">
                        <p className="text-4xl font-bold text-blue-500 mb-2">{stat.value}</p>
                        <p className="text-gray-700">{stat.label}</p>
                    </div>
                ))}
            </section>

            {/* Software Development Section */}
            <section className="flex flex-col md:flex-row items-center w-11/12 mx-auto">
                <div className="md:w-1/2 p-4">
                    <img
                        src="https://cdn.pixabay.com/photo/2021/08/04/13/06/software-developer-6521720_640.jpg"
                        alt="About Qore Web Software Development"
                        className="rounded-md shadow-md"
                    />
                </div>
                <div className="md:w-1/2 p-4">
                    <h2 className="text-3xl font-bold mb-4">Software Development</h2>
                    <p className="text-gray-700">
                        Our team excels in building high-performance websites and mobile applications tailored to meet the unique needs of our clients. Using cutting-edge technologies and best practices, we develop solutions that are secure, scalable, and user-friendly. Whether you need a custom web platform, a mobile app, or an enterprise solution, we ensure each product is optimized for the best user experience and long-term success.

                    </p>
                </div>
            </section>


            <section className="flex flex-col md:flex-row items-center w-11/12 mx-auto">

                <div className="md:w-1/2 p-4">
                    <h2 className="text-3xl font-bold mb-4">Blockchain Solutions
                    </h2>
                    <p className="text-gray-700">
                        We offer comprehensive expertise in blockchain development, covering both public and private blockchain frameworks. Our services include the design and implementation of decentralized applications (DApps), smart contract creation, as well as thorough auditing and security testing. We empower businesses to embrace the future of secure, transparent, and efficient transactions, helping to unlock the full potential of blockchain technology.


                    </p>
                </div>
                <div className="md:w-1/2 p-4">
                    <img
                        src="https://cdn.pixabay.com/photo/2018/07/14/11/28/blockchain-3537389_1280.jpg"
                        alt="About Qore Web Software Development"
                        className="rounded-md shadow-md"
                    />
                </div>
            </section>
            <section className="flex flex-col md:flex-row items-center w-11/12 mx-auto">
                <div className="md:w-1/2 p-4">
                    <img
                        src="https://cdn.pixabay.com/photo/2021/08/05/12/36/software-development-6523979_640.jpg"
                        alt="About Qore Web Software Development"
                        className="rounded-md shadow-md"
                    />
                </div>
                <div className="md:w-1/2 p-4">
                    <h2 className="text-3xl font-bold mb-4">Gaming</h2>
                    <p className="text-gray-700">

                        Our team is passionate about gaming and provides state-of-the-art game development services. We handle everything from concept and design to full-scale game development and integration with various gaming platforms. With a focus on innovation and creativity, we help gaming companies create immersive, engaging experiences that captivate players. Our services also extend to game monetization strategies, multiplayer integration, and optimization for cross-platform play.


                    </p>
                </div>
            </section>
            <section className="flex flex-col md:flex-row items-center w-11/12 mx-auto">

                <div className="md:w-1/2 p-4">
                    <h2 className="text-3xl font-bold mb-4">Chatbots & Conversational AI</h2>
                    <p className="text-gray-700">

                        In the world of AI-driven interactions, our chatbot solutions stand out by offering intuitive and engaging conversational interfaces. We specialize in creating intelligent bots that enhance customer service, improve sales processes, and streamline business operations. Our chatbots are designed to be adaptable, scalable, and capable of providing seamless interactions across various platforms, from websites and mobile apps to social media and messaging services.




                    </p>
                </div>
                <div className="md:w-1/2 p-4">
                    <img
                        src="https://cdn.pixabay.com/photo/2023/01/14/17/19/ai-generated-7718658_640.jpg"
                        alt="About Qore Web Software Development"
                        className="rounded-md shadow-md"
                    />
                </div>
            </section>
            <section className="flex flex-col md:flex-row items-center w-11/12 mx-auto">
                <div className="md:w-1/2 p-4">
                    <img
                        src="https://cdn.pixabay.com/photo/2019/02/17/03/18/indoors-4001482_640.jpg"
                        alt="About Qore Web Software Development"
                        className="rounded-md shadow-md"
                    />
                </div>
                <div className="md:w-1/2 p-4">
                    <h2 className="text-3xl font-bold mb-4">Customer-Centric Approach</h2>
                    <p className="text-gray-700">
                        At the heart of our business is a commitment to exceptional customer service. We work closely with each client to understand their specific needs, challenges, and goals. Our team is dedicated to delivering solutions that not only meet but exceed expectations, ensuring our clients achieve tangible results.

                    </p>
                </div>
            </section>
        </div>
    );
};
