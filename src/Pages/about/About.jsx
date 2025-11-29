import React from 'react';
import aboutpic from '../../assets/collegue.jpg'
const About = () => {
    return (
        <section className="grid grid-cols-1 md:grid-cols-5 bg-gradient-to-t from-indigo-950 to-black py-10 px-6 md:px-12 gap-8">
            {/* Left: Image */}
            <div className='md:col-span-2 flex justify-center md:justify-start items-center'>
                <img
                    className='rounded-md shadow-lg'
                    src={aboutpic}
                    alt="About us"
                />
            </div>

            {/* Right: Text */}
            <div className='md:col-span-3 flex flex-col justify-center space-y-8'>
                <div className='space-y-5 text-center md:text-left'>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold">About Us</h2>
                    <p className="max-w-3xl text-base sm:text-lg md:text-lg leading-relaxed text-gray-200">
                        Hi, We are <span className="font-semibold text-indigo-400">Brand Marketing Agency</span> —
                        a digital marketer team passionate about helping brands grow online.
                        We specialize in Facebook & Instagram ads, social media strategy,
                        and lead generation campaigns that convert.
                        Let’s turn your ideas into measurable results!
                    </p>
                    <p className='text-gray-200'>
                        Our CEO <span className="font-semibold text-indigo-400"><a href="https://www.facebook.com/mk.kamran.ahmed">Kamran Ahmed</a></span> —
                        With 3 years of hands-on experience in Meta Ads Campaign Management and Social Media Growth, I have successfully helped businesses, brands, and personal profiles achieve measurable digital success. My expertise covers the full spectrum of social media marketing—starting from strategic planning to execution, optimization, and performance analysis.!
                    </p>
                </div>

                {/* Skills */}
                <div className='space-y-5 text-center md:text-left'>
                    <h3 className='text-xl sm:text-2xl font-bold text-white'>Skilled In</h3>
                    <div className='flex flex-wrap justify-center md:justify-start gap-4'>
                        <button className='btn btn-sm sm:btn-md md:btn-lg border-blue-500 shadow shadow-slate-300'>Facebook</button>
                        <button className='btn btn-sm sm:btn-md md:btn-lg border-blue-500 shadow shadow-slate-300'>Instagram</button>
                        <button className='btn btn-sm sm:btn-md md:btn-lg border-blue-500 shadow shadow-slate-300'>Tiktok</button>
                        <button className='btn btn-sm sm:btn-md md:btn-lg border-blue-500 shadow shadow-slate-300'>Youtube</button>
                        <button className='btn btn-sm sm:btn-md md:btn-lg border-blue-500 shadow shadow-slate-300'>Twitter</button>
                    </div>
                </div>
            </div>
        </section>

    );
};

export default About;