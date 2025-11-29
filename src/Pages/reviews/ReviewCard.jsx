import React from 'react';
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
const ReviewCard = ({ reviews }) => {
    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {reviews.map((r) => (
                    <article key={r.id} className="border border-blue-500 rounded-lg p-4 ">
                        <div className="flex items-start gap-3">
                            <div className="flex-shrink-0">
                                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center text-white font-semibold">{r.name.split(' ').map(n => n[0]).slice(0, 2).join('')}</div>
                            </div>
                            <div className="flex-1">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-sm font-medium ">{r.name}</h3>
                                        <p className="text-xs ">{r.date}</p>
                                    </div>
                                    <div className="flex items-center" aria-hidden>
                                        {/* stars */}
                                        <div className="flex items-center gap-1">
                                            {[1, 2, 3, 4, 5].map((i) => (
                                                <Star key={i} filled={i <= r.rating} />
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <p className="mt-3  text-sm">{r.text}</p>

                                <div className="mt-4 flex items-center gap-3 text-sm ">
                                    <button className="px-2 py-1 border border-blue-500 rounded hover:bg-gray-100">Helpful</button>
                                    <button className="px-2 py-1 border rounded border-red-500 hover:bg-gray-100">Report</button>
                                </div>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

        </div>
    );
};

export default ReviewCard;