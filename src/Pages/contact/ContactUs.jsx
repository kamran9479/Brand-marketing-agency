import React from 'react';

const ContactUs = () => {
    return (
        <section className="min-h-screen shadow-2xl shadow-teal-600 p-5 bg-gradient-to-r from-fuchsia-950 to-green-950 px-4 md:px-8 border">
            <h1 className='text-4xl text-center font-bold mb-8'>Contact Form</h1>
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
                {/* Left Text Section */}
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold  mb-4">
                        Get in Touch
                    </h2>
                    <p className=" mb-6">
                        Have any questions or want to discuss your next project?
                        Feel free to reach out — we’d love to hear from you!
                    </p>

                    <ul className="space-y-3 ">
                        <li>
                            <strong>📍 Address:</strong> 3100 Zindabazar, Sylhet, Bangladesh
                        </li>
                        <li>
                            <strong>📞 Phone:</strong> +880 1623614481
                        </li>
                        <li>
                            <strong>✉️ Email:</strong> Brand.marketing987@gmail.com
                        </li>
                    </ul>
                </div>

                {/* Right Form Section */}
                <div className="p-6 rounded-lg shadow">
                    <form className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium ">
                                Full Name
                            </label>
                            <input
                                type="text"
                                className="w-full mt-1 p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="Enter your name"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium ">
                                Email
                            </label>
                            <input
                                type="email"
                                className="w-full mt-1 p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="Enter your email"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium ">
                                Message
                            </label>
                            <textarea
                                rows="4"
                                className="w-full mt-1 p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="Write your message"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-600  py-2 rounded-md hover:bg-blue-700 transition-all"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
       
    );
};

export default ContactUs;