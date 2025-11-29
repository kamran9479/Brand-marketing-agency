import React from 'react';

const PortfolioDiv = () => {
    return (
        <div className='py-10'>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-4 text-white rounded-xl">

                {/* Left Side Image */}
                <div className="flex items-center justify-center">
                    <img
                        src="https://img.freepik.com/free-photo/close-up-coffee-table-with-two-colleague_197531-344.jpg?semt=ais_incoming&w=740&q=80"
                        alt="Project"
                        className="w-full h-full object-cover rounded-2xl shadow-lg"
                    />
                </div>

                {/* Right Side Info */}
                <div className="space-y-3">
                    <div className="">
                        <div className="flex justify-between">
                            <h2 className="text-xl md:text-3xl font-bold uppercase">XYZ Campaign</h2>
                            <p ><span className="font-semibold underline">Budget :</span> $300</p>
                        </div>
                        <p className="mt-4 text-sm">
                            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore temporibus tenetur enim placeat, maiores voluptatem repudiandae harum totam consectetur inventore minus, error beatae ex recusandae veniam. Exercitationem commodi nobis facere!
                        </p>

                    </div>


                    <div className="grid md:grid-cols-2">
                        <div className="space-y-3">
                            <p><span className="font-semibold underline">Client Name :</span> Kamran Ahmed</p>
                            <p><span className="font-semibold underline">Rating :</span> ⭐⭐⭐⭐⭐ (5/5)</p>

                            <p>
                                <span className="font-semibold">Project Link :</span>{" "}
                                <a href="#" className="text-blue-400 underline">
                                    Visit Project
                                </a>
                            </p>
                        </div>
                        <div className="space-y-3">
                            <p><span className="font-semibold underline">Media :</span> Facebook, Instagram, TikTok</p>
                            <p><span className="font-semibold underline">Key Work :</span> Ads Strategy, Targeting, Optimization</p>
                            <p><span className="font-semibold underline">Performance :</span> 250% ROI, 20k Engagement</p>
                        </div>

                    </div>
                    <div className="flex justify-between text-sm">
                        <p><span className="font-semibold">Start Date :</span> 12 Jan 2025</p>
                        <p><span className="font-semibold">End Date :</span> 25 Jan 2025</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PortfolioDiv;