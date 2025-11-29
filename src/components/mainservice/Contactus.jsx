import React from 'react'

export const Contactus = () => {
    return (
        <section id="contact" class="contact section  ">

            {/* <!-- Section Title --> */}
            <div className='bg-deepPurple text-white mt-[70px] py-16'>
                <div class="container mx-auto text-center mb-10">
                    <h2 className="text-3xl w-1/5 m-auto font-bold flex items-center ">
                        <span className="flex-grow h-[3px] bg-purple-500 mr-4"></span>
                        Contact
                        <span className="flex-grow h-[3px] bg-purple-500 ms-4"></span>
                    </h2>
                    {/* <h2 class="text-3xl font-bold">Contact</h2> */}
                    <p class="text-white mt-2">If you have any queries kindly take a moment to fill up this form, Our representatives will contact you shortly.</p>
                </div>
                {/* <!-- End Section Title --> */}

                <div class="w-11/12 mx-auto" >
                    <div class="flex gap-8 flex-wrap justify-evenly">

                        {/* <!-- Contact Info --> */}
                        <div class="w-full lg:w-1/2 space-y-8">
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {/* <!-- Address --> */}
                                <div class="info-item text-center p-10 shadow-md rounded-lg bg-white text-deepPurple">
                                    <i class="bi bi-geo-alt text-3xl text-blue-600 mb-4"></i>
                                    <h3 class="text-lg font-semibold">Address</h3>
                                    <p>H. No. 1/10243-A, 1st Floor Gali No-1, </p>
                                    <p>West Gorakh Park, Shahdara, Delhi-110032</p>
                                </div>

                                {/* <!-- Call Us --> */}
                                <div class="info-item text-center p-10 shadow-md rounded-lg bg-white text-deepPurple">
                                    <i class="bi bi-telephone text-3xl text-blue-600 mb-4"></i>
                                    <h3 class="text-lg font-semibold">Call Us</h3>
                                    <p>6203561437</p>
                                    {/* <p>+1 6678 254445 41</p> */}
                                </div>

                                {/* <!-- Email Us --> */}
                                <div class="info-item text-center p-10 shadow-md rounded-lg bg-white text-deepPurple">
                                    <i class="bi bi-envelope text-3xl text-blue-600 mb-4"></i>
                                    <h3 class="text-lg font-semibold">Email Us</h3>
                                    <p>abdulansari251298@gmail.com</p>
                                    {/* <p>contact@example.com</p> */}
                                </div>

                                {/* <!-- Open Hours --> */}
                                <div class="info-item text-center p-10 shadow-md rounded-lg bg-white text-deepPurple">
                                    <i class="bi bi-clock text-3xl text-blue-600 mb-4"></i>
                                    <h3 class="text-lg font-semibold">Open Hours</h3>
                                    <p>Monday - Friday</p>
                                    <p>9:00AM - 05:00PM</p>
                                </div>
                            </div>
                        </div>

                        {/* <!-- Contact Form --> */}
                        <div class="w-full lg:w-1/3">
                            <form action="forms/contact.php" method="post" class="space-y-6 bg-white p-8 shadow-lg rounded-lg" data-aos-delay="200">
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <input type="text" name="name" class="form-control w-full p-3 border border-gray-300 rounded-lg" placeholder="Your Name" required />
                                    <input type="email" class="form-control w-full p-3 border border-gray-300 rounded-lg" name="email" placeholder="Your Email" required />
                                </div>

                                <input type="text" class="form-control w-full p-3 border border-gray-300 rounded-lg" name="subject" placeholder="Subject" required />
                                <textarea class="form-control w-full p-3 border border-gray-300 rounded-lg" name="message" rows="2" placeholder="Message" required></textarea>

                                <div class="text-center">
                                    <div class="loading hidden">Loading</div>
                                    <div class="error-message hidden"></div>
                                    <div class="sent-message hidden">Your message has been sent. Thank you!</div>
                                    <button type="submit" class="bg-purple-900 text-white py-2 px-6 rounded-lg hover:bg-deepPurple">Send Message</button>
                                </div>
                            </form>
                        </div>
                        {/* <!-- End Contact Form --> */}

                    </div>
                </div>
            </div>
        </section>
    )
}
