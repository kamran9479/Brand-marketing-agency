import { useLoaderData } from "react-router-dom";

const ServiceDetails = () => {
    const service = useLoaderData();
    console.log(service)


    return (
        <div className="min-h-screen bg-black text-gray-200 flex items-center justify-center px-6 py-12">
            <div className="max-w-4xl w-full bg-neutral rounded-lg shadow-lg overflow-hidden">

                {/* Image */}
                <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-72 object-center"
                />

                {/* Content */}
                <div className="p-6">
                    {/* Title */}
                    <h1 className="text-3xl font-bold text-primary mb-4">
                        {service.title}
                    </h1>

                    {/* Description */}
                    <p className="text-gray-300 mb-6">{service.description}</p>

                    {/* Features */}
                    <div className="mb-6">
                        <h2 className="text-xl font-semibold text-secondary mb-3">
                            Features
                        </h2>
                        <ul className="list-disc list-inside space-y-2 text-gray-400">
                            {service.features.map((feature, index) => (
                                <li key={index}>{feature}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Category & Platform */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div className="bg-base-200 p-4 rounded-lg">
                            <p className="text-sm text-gray-400">Category</p>
                            <p className="text-lg font-medium text-white">{service.category}</p>
                        </div>
                        <div className="bg-base-200 p-4 rounded-lg">
                            <p className="text-sm text-gray-400">Platform</p>
                            <p className="text-lg font-medium text-white">
                                {service.platform || service.platforms?.join(", ")}
                            </p>
                        </div>
                    </div>

                    {/* Pricing */}
                    <div className=" p-6 rounded-l mb-6">
                        <h2 className="text-xl font-semibold mb-2">Pricing</h2>
                        <p className="text-lg">
                            Starting from:{" "}
                            <span className="font-bold">
                                {service.pricing.currency} {service.pricing.starting_from}
                            </span>
                        </p>
                    </div>

                    {/* CTA Button */}
                    <div className="mt-6 text-center">
                        <button className="btn btn-primary">
                            Get Started
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ServiceDetails;
