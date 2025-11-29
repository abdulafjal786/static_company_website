import React, { useState } from 'react'
import { FaClock, FaGoogleWallet, FaPhone } from 'react-icons/fa'
import { FaEnvelope } from 'react-icons/fa6'
import emailjs from "@emailjs/browser";

export const ContactUs = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
        number: "",
    });

    const [status, setStatus] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        setStatus("Sending...");

        emailjs
            .send(
                "xx", // Replace with your EmailJS Service ID
                "xx", // Replace with your EmailJS Template ID
                formData,
                "xx" // Replace with your EmailJS User ID
            )
            .then(
                (response) => {
                    console.log("SUCCESS!", response.status, response.text);
                    setStatus("Your message has been sent successfully!");
                    setFormData({ name: "", email: "", subject: "", message: "" ,number:""});
                },
                (error) => {
                    console.error("FAILED...", error);
                    setStatus("Failed to send the message. Please try again.");
                }
            );
    };

    return (
        <section id="contact" class="contact section py-16 bg-deepPurple">

            {/* <!-- Section Title --> */}
            <div class="container mx-auto text-center mb-10" data-aos="fade-up">
                <h2 className="text-3xl w-1/5 m-auto font-bold text-white flex items-center ">
                    <span className="flex-grow h-[3px] bg-purple-500 mr-4"></span>
                    Contact
                    <span className="flex-grow h-[3px] bg-purple-500 ms-4"></span>
                </h2>
                {/* <h2 class="text-3xl font-bold">Contact</h2> */}
                <p class="text-white mt-2">If you have any queries kindly take a moment to fill up this form, Our representatives will contact you shortly.</p>
            </div>
            {/* <!-- End Section Title --> */}

            <div class="w-11/12 mx-auto" data-aos="fade-up" data-aos-delay="100">
                <div class="flex gap-8 flex-wrap justify-evenly">

                    {/* <!-- Contact Info --> */}
                    <div class="w-full lg:w-1/2 space-y-8">
                        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* <!-- Address --> */}
                            <div class="info-item text-center p-10 shadow-md rounded-lg bg-white" data-aos="fade" data-aos-delay="200">
                                {/* <i class="bi bi-geo-alt text-3xl text-blue-600 mb-4"></i> */}
                                <div className='flex justify-center'>
                                    <FaGoogleWallet className='text-3xl text-blue-600 mb-4 me-2' />
                                    <h3 class="text-lg font-semibold">Address</h3>
                                </div>
                                <p>H. No. 1/10243-A, 1st Floor Gali No-1, </p>
                                <p>West Gorakh Park, Shahdara, Delhi-110032</p>
                            </div>

                            {/* <!-- Call Us --> */}
                            <div class="info-item text-center p-10 shadow-md rounded-lg bg-white" data-aos="fade" data-aos-delay="300">
                                {/* <i class="bi bi-telephone text-3xl text-blue-600 mb-4"></i> */}
                                <div className='flex justify-center'>
                                    <FaPhone className='text-3xl text-blue-600 mb-4 me-2' />
                                    <h3 class="text-lg font-semibold">Call Us</h3>
                                </div>
                                <p>6203561437</p>
                                {/* <p>+1 6678 254445 41</p> */}
                            </div>

                            {/* <!-- Email Us --> */}
                            <div class="info-item text-center p-10 shadow-md rounded-lg bg-white" data-aos="fade" data-aos-delay="400">
                                {/* <i class="bi bi-envelope text-3xl text-blue-600 mb-4"></i> */}
                                <div className='flex justify-center'>
                                    <FaEnvelope className='text-3xl text-blue-600 mb-4 me-2' />
                                    <h3 class="text-lg font-semibold">Email Us</h3>
                                </div>
                                <p className='ms-[-20px]'>abdulansari251298@gmail.com</p>
                                {/* <p>contact@example.com</p> */}
                            </div>

                            {/* <!-- Open Hours --> */}
                            <div class="info-item text-center p-10 shadow-md rounded-lg bg-white" data-aos="fade" data-aos-delay="500">
                                {/* <i class="bi bi-clock text-3xl text-blue-600 mb-4"></i> */}
                                <div className='flex justify-center'>
                                    <FaClock className=" text-3xl text-blue-600 mb-4 me-2" />
                                    <h3 class="text-lg font-semibold">Open Hours</h3>
                                </div>
                                <p>Monday - Friday</p>
                                <p>9:00AM - 05:00PM</p>
                            </div>
                        </div>
                    </div>

                    {/* <!-- Contact Form --> */}
                    <div className="w-full lg:w-1/3 mx-auto">
                        <form
                            onSubmit={handleSubmit}
                            className="space-y-6 bg-white p-8 shadow-lg rounded-lg"
                        >
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    name="name"
                                    className="form-control w-full p-3 border border-gray-300 rounded-lg"
                                    placeholder="Your Name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                />
                                <input
                                    type="email"
                                    name="email"
                                    className="form-control w-full p-3 border border-gray-300 rounded-lg"
                                    placeholder="Your Email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <input
                                type="text"
                                name="subject"
                                className="form-control w-full p-3 border border-gray-300 rounded-lg"
                                placeholder="Subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="number"
                                name="number"
                                className="form-control w-full p-3 border border-gray-300 rounded-lg"
                                placeholder="Mobile number"
                                value={formData.number}
                                onChange={handleChange}
                                required
                            />
                            <textarea
                                name="message"
                                className="form-control w-full p-3 border border-gray-300 rounded-lg"
                                placeholder="Message"
                                value={formData.message}
                                onChange={handleChange}
                                rows="4"
                                required
                            />
                            <div className="text-center">
                                {status && <p className="text-sm mb-2">{status}</p>}
                                <button
                                    type="submit"
                                    className="bg-purple-800 text-white py-2 px-6 rounded-lg hover:bg-deepPurple"
                                >
                                    Send Message
                                </button>
                            </div>
                        </form>
                    </div>
                    {/* <!-- End Contact Form --> */}

                </div>
            </div>
        </section>

    )
}
