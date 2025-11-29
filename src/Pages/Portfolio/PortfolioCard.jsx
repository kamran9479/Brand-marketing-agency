
import { useNavigate } from 'react-router-dom';

const PortfolioCard = ({ d }) => {
    const navigate = useNavigate()
    const data = d
    if (!data) { 
        return <p className='w-full min-h-screen text-red-600'> not found</p>
    }
    return (

        <div>
            <div className='grid md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4'>
                {
                    data.map(data => <div className="card bg-white/10 backdrop-blur-lg shadow-xl shadow-slate-400 border border-white/20 rounded-2xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
                        <figure className="px-6 pt-6">
                            <img
                                src={data.img}
                                alt={data.title}
                                className="rounded-xl w-full h-48 object-cover shadow-md"
                            />
                        </figure>

                        <div className="card-body px-6 pb-6">
                            <h2 className="card-title text-xl font-semibold text-white">
                                {data.title}
                            </h2>

                            <p className="text-gray-300 text-sm leading-relaxed text-start">
                                {data.description}
                            </p>

                            <div className="flex flex-wrap gap-2 mt-4">
                                {data.skills.map((skill, i) => (
                                    <span
                                        key={i}
                                        className="px-3 py-1 text-xs font-medium rounded-full border border-indigo-400 text-indigo-300 bg-indigo-400/10"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>)

                }
            </div>
            <div className='flex justify-center mt-12'>
                <button onClick={() => navigate('/portfolio')} className="btn btn-lg md:btn-xl border-blue-500 text-white hover:shadow-[0_0_15px_rgba(16,185,129,0.8)] transition-all">
                    View More
                </button>
            </div>
        </div>
    );
};

export default PortfolioCard;