import React from 'react';

export const Career = () => {
    const blogPosts = [
        {
            id: 192,
            title: "Web Developer",
            
            imageUrl: "https://www.nitsotech.com/wp-content/uploads/provident-fund-scaled.webp",
            altText: "What is Provident Fund (PF)? Meaning, Benefits & Types",
            excerpt: "Provident Funds (PF) play a key role in providing financial and social security in India. These savings schemes are designed to help employees build a secure financial future for their retirement. By making regular...",
            readTime: "11 minute read",
            updatedDate: "27 November, 2024",
            category: "Finance",
        },
        {
            id: 7892,
            title: "Content Writer",
            imageUrl: "https://www.nitsotech.com/wp-content/uploads/Payroll-2.png",
            altText: "What is Payroll? Meaning, Stages & Processing Methods",
            excerpt: "Payroll is an important part of every business. It affects not only employees but also the overall financial health of the organization. In this blog, we will explain what payroll is, the difference between payroll and...",
            readTime: "12 minute read",
            updatedDate: "26 November, 2024",
            category: "HR",
        },
        // Add more job-related posts here
    ];

    return (
        <div className="bg-gray-50 min-h-screen">
            {/* Hero Section */}
            <section className="text-center bg-deepPurple text-white py-12 rounded-md mb-8 mt-16">
                <h1 className="text-4xl font-bold mb-4">Career Opportunities at Qore Web</h1>
                <h2 className="text-2xl font-semibold mb-4">Explore our latest job openings and updates</h2>
                <p className="text-lg">
                    Join our team and be part of a journey that values innovation and growth.
                </p>
                <a
                    href="/contact"
                    className="mt-6 inline-block bg-white text-purple-600 font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-gray-100"
                >
                    Get in Touch
                </a>
            </section>

            {/* Job Listings */}
            <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-16">
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {blogPosts.map((post) => (
                        <article
                            key={post.id}
                            className="bg-white shadow-md rounded-lg overflow-hidden transition-transform transform hover:scale-105"
                        >
                            <a href="#">
                                <img
                                    decoding="async"
                                    src={post.imageUrl}
                                    alt={post.altText}
                                    className="w-full h-56 object-cover"
                                />
                            </a>
                            <div className="p-4">
                                <h2 className="text-lg font-semibold text-gray-800">
                                    <a href="#" className="hover:text-purple-600">
                                        {post.title}
                                    </a>
                                </h2>
                                <p className="text-sm text-gray-500 mt-1">
                                    {post.readTime} ● Updated: {post.updatedDate}
                                </p>
                                <p className="text-gray-600 mt-3"> <span className='font-bold'>Decription :- </span><br/> {post.excerpt}</p>
                                
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            {/* Call to Action */}
            <section className="bg-purple-100 py-12 mt-16 text-center">
                <h2 className="text-3xl font-bold text-purple-600 mb-4">
                    Ready to Join Our Team?
                </h2>
                <p className="text-lg text-gray-700 mb-6">
                    We are always looking for passionate and talented individuals to grow with us.
                </p>
                <a
                    href="/contact"
                    className="inline-block bg-deepPurple text-white font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-purple-700"
                >
                    Apply Now
                </a>
            </section>
        </div>
    );
};
