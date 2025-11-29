
import About from '../about/About';
import Hero from '../../component/Hero';
import ContactUs from '../contact/ContactUs';
import {  useNavigate } from "react-router-dom";
import ServiceComponent from '../services/ServiceComponent';
import PortfolioCard from './../Portfolio/PortfolioCard';
import Header from '../../component/Header';
import { useEffect, useState } from 'react';


const reviews = [

    {
        id: 1,
        name: "Aisha Rahman",
        rating: 5,
        text: "Amazing service — quick, professional, and exceeded my expectations!",
    },
    {
        id: 2,
        name: "Rafiq Hossain",
        rating: 4,
        text: "Very good overall. A couple of small issues but customer support resolved them fast.",
    },
    {
        id: 3,
        name: "Maya Khan",
        rating: 5,
        text: "Lovely experience. The team was friendly and the result was perfect for my needs.",
    },
];


function Star({ filled }) {
    return (
        <svg
            className={`w-4 h-4 ${filled ? "text-yellow-400" : "text-gray-300"}`}
            viewBox="0 0 20 20"
            fill={filled ? "currentColor" : "none"}
            stroke={filled ? "none" : "currentColor"}
            strokeWidth="1"
            aria-hidden="true"
        >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.95a1 1 0 00.95.69h4.153c.969 0 1.371 1.24.588 1.81l-3.36 2.44a1 1 0 00-.364 1.118l1.287 3.95c.3.921-.755 1.688-1.54 1.118l-3.36-2.44a1 1 0 00-1.176 0l-3.36 2.44c-.784.57-1.84-.197-1.54-1.118l1.287-3.95a1 1 0 00-.364-1.118L2.07 9.377c-.783-.57-.38-1.81.588-1.81h4.153a1 1 0 00.95-.69l1.286-3.95z" />
        </svg>
    );
}

const Home = () => {

const [fata,setFata]= useState([])
    useEffect(() => {
        fetch('/public/PortfolioCard.json')
            .then(res => res.json())
            .then(data => setFata(data))
    }, [])
    const d = fata.slice(0, 3)
    const navigate = useNavigate();

    return (
        <div className='space-y-20'>

            <Hero></Hero>
            <div className='border border-b-teal-500'></div>
            <About></About>
            <div className='border border-b-teal-500'></div>
            <ServiceComponent></ServiceComponent>
            <div className='border border-b-teal-500'></div>
            <Header title={'Our Portfolio'} subTitle={'Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laudantium, quas.'}></Header>
            <PortfolioCard d={d}></PortfolioCard>

            <div className='border border-b-teal-500'></div>
            <section className="py-4">
                <Header title={'What Our Clients Say'} subTitle={'Some of our happy customers’ feedback'}></Header>
                <div className="grid mt-5 grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {reviews.map((r) => (
                        <article key={r.id} className="border rounded-lg p-5 shadow-sm">
                            <div className="flex items-center justify-center gap-1 mb-3">
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <Star key={i} filled={i <= r.rating} />
                                ))}
                            </div>
                            <p className=" italic mb-3">“{r.text}”</p>
                            <h3 className="text-sm font-semibold ">— {r.name}</h3>
                        </article>
                    ))}
                </div>
                <div className="text-center mt-8">
                    <button
                        onClick={() => navigate('/review')}
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all"
                    >
                        View All Reviews
                    </button>
                </div>
            </section>

            <div className='border border-b-teal-500'></div>
            <ContactUs></ContactUs>
        </div>
    );
};

export default Home;