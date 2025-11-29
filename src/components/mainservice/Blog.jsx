import React from 'react';

const blogPosts = [
    {
        id: 192,
        title: "What is Provident Fund (PF)? Meaning, Benefits & Types",
        imageUrl: "https://www.nitsotech.com/wp-content/uploads/provident-fund-scaled.webp",
        altText: "What is Provident Fund (PF)? Meaning, Benefits & Types",
        excerpt: "Provident Funds (PF) play a key role in providing financial and social security in India. These savings schemes are designed to help employees build a secure financial future for their retirement. By making regular...",
        readTime: "11 minute read",
        updatedDate: "27 November, 2024",
        category: "Blog",
    },
    {
        id: 7892,
        title: "What is Payroll? Meaning, Stages & Processing Methods",
        imageUrl: "https://www.nitsotech.com/wp-content/uploads/Payroll-2.png",
        altText: "What is Payroll? Meaning, Stages & Processing Methods",
        excerpt: "Payroll is an important part of every business. It affects not only employees but also the overall financial health of the organization. In this blog, we will explain what payroll is, the difference between payroll and...",
        readTime: "12 minute read",
        updatedDate: "26 November, 2024",
        category: "Blog",
    },
    // Add more blog posts here
];

export const Blog = () => {
    return (
        <div className="">
               
                <section className="text-center bg-deepPurple text-white py-12 rounded-md mb-8 mt-[70px]">
                <h1 className="text-4xl font-bold mb-4">Blog Qore Web</h1>
                <h2 className="text-2xl font-semibold mb-4">Stay updated with our latest posts</h2>
                {/* <p className="text-lg">We are unique and hard-working! We work for better products.</p> */}
                <a
                    href="/contact"
                    className="mt-6 inline-block bg-white text-blue-500 font-semibold px-6 py-3 rounded-lg shadow-md hover:bg-gray-100"
                >
                    Get in Touch
                </a>
            </section>
                    <div className="max-w-7xl mx-auto mt-[70px]">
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
                                    <a href="#" className="hover:text-blue-600">
                                        {post.title}
                                    </a>
                                </h2>
                                <p className="text-sm text-gray-500 mt-1">{post.readTime} ● Updated: {post.updatedDate}</p>
                                <p className="text-gray-600 mt-3">{post.excerpt}</p>
                                <a
                                    href="#"
                                    className="inline-block mt-4 text-blue-600 hover:underline font-medium"
                                >
                                    Read more
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </div>
    );
};
