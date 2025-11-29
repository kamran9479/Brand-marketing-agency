
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';


const ServiceComponent = () => {
    const [services, setServices] = useState([])
    useEffect(() => {
        fetch('./Services.json')
            .then(res => res.json())
            .then(data => {
                console.log(data)
                setServices(data.services)
            })

    })
    return (
        <div>
            <div>
                <div className='p-3'>
                    <h2 className="text-3xl font-bold text-center mb-2 underline">Our Services</h2>
                    <h3 className='text-center'>Services we offer for our clients</h3>
                </div>


                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className=" bg-gradient-to-l from-gray-500 to-gray-800  shadow-lg shadow-emerald-500 border  rounded-2xl p-5 space-y-4 text-center hover:shadow-xl transition-all duration-300"
                        >
                            <h3 className="text-xl font-semibold text-white mb-2">
                                {service.title}
                            </h3>

                            <ul className="text-sm text-white/80 text-left space-y-1">
                                {service.features.map((data, i) => (
                                    <li key={i}>{data}</li>
                                ))}
                            </ul>

                            <button className="btn border-none bg-gradient-to-r from-emerald-500 to-teal-600 text-white hover:shadow-[0_0_15px_rgba(16,185,129,0.8)] transition-all">
                                <Link to={`/services/serviceDetails/${service.id}`}> View Details</Link>
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ServiceComponent;