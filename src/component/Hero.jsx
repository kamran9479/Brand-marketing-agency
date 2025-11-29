
import brandPic from '../assets/brand logo.jpg'
import { FaWhatsapp, FaFacebook, FaInstagram } from "react-icons/fa";

const Hero = () => {
    return (
        <div className="px-6 py-10 bg-gradient-to-b from-indigo-950 to-black w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

                {/* Left Side - Text */}
                <div className="flex flex-col justify-center space-y-5 text-center md:text-left">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight">
                        Increase your <br /> Business <br /> with us!
                    </h1>

                    <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                        ✨We help businesses grow with smart branding, creative strategies, and impactful marketing solutions.
                        From brand marketing and paid advertising to website development, graphics design, and follower growth –
                        we deliver everything your business needs to stand out. Our business development team ensures you reach
                        the right audience, build a strong presence, and achieve real results. Let’s take your brand to the next level together.🚀
                    </p>

                    <div className="flex justify-center md:justify-start">

                        <button className="btn btn-md rounded-md bg-[linear-gradient(264deg,_#df8908_-5.09%,_#b415ff_102.06%)]"><a target="_blank"
                            rel="noopener noreferrer" href="https://wa.me/8801623614481">Connect With Me</a></button>

                    </div>
                </div>

                {/* Right Side - Image + Social Links */}
                <div className="flex flex-col gap-4 justify-center items-center md:items-end">
                    <img
                        src={brandPic}
                        alt="Brand Logo"
                        className="w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 object-cover rounded-full shadow-2xl border border-white/20"
                    />

                    <div className="gap-3 grid grid-cols-1 md:grid-cols-3 justify-center md:justify-end">
                        <a
                            href="https://wa.me/8801623614481"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="gap-2 btn btn-md sm:btn-md border border-blue-500 rounded-2xl text-white hover:bg-green-600 transition-all"
                        >
                            <FaWhatsapp className="text-xl sm:text-2xl text-green-400" />
                            WhatsApp
                        </a>

                        <a
                            href="https://www.facebook.com/profile.php?id=61579757627228"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="gap-2 btn btn-md sm:btn-md border border-blue-500 rounded-2xl text-white hover:bg-blue-600 transition-all"
                        >
                            <FaFacebook className="text-xl sm:text-2xl text-blue-400" />
                            Facebook
                        </a>

                        <a
                            href="https://www.instagram.com/wadi_ahmed_?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                            target="_blank"
                            rel="noopener noreferrer"
                            className=" gap-2 btn btn-md sm:btn-md border border-blue-500 rounded-2xl text-white hover:bg-pink-600 transition-all"
                        >
                            <FaInstagram className="text-xl sm:text-2xl text-pink-400" />
                            Instagram
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
