import React from 'react';

const ReviewForm = () => {
    return (
        <div>
            <div className="p-6 rounded-lg shadow">
                <form className="space-y-4">
                    <div className='grid grid-cols-2 gap-4'>
                        <div>
                            <label className="block text-sm font-medium ">
                                Full Name
                            </label>
                            <input
                                type="text"
                                className="w-full mt-1 p-2 border border-blue-500 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="Enter your name"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium ">
                                Email
                            </label>
                            <input
                                type="email"
                                className="w-full mt-1 p-2 border border-blue-500 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                                placeholder="Enter your email"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium ">
                            Message
                        </label>
                        <textarea
                            rows="4"
                            className="w-full mt-1 p-2 border border-blue-500 rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
                            placeholder="Write your message"
                        ></textarea>
                    </div>
                    <div className="flex items-center gap-2">
                        <label className="text-sm font-medium">Rating:</label>
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                type="button"
                                className="text-yellow-400 hover:text-yellow-500 text-xl"
                            >
                                ★
                            </button>
                        ))}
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
    );
};

export default ReviewForm;