import React, { useEffect, useState } from "react";
import ReviewCard from "./ReviewCard";
import ReviewForm from "./ReviewForm";
import Header from "../../component/Header";

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([])

  useEffect(() => {
    fetch('/Reviews.json')
      .then(res => res.json())
      .then(reviews => setReviews(reviews))
  })
  return (
    <div className="min-h-screen py-10 px-4 md:px-8">
      <div className="max-w-6xl space-y-8 mx-auto">
        <Header title={'Customer Review Form'} subTitle={'Give your valuable feedback — honest feedback can improve our services.'}></Header>

        {/* Review Form */}
        <ReviewForm></ReviewForm>

        {/* Review Stats Section */}
        <section className="shadow-sm rounded-lg p-6 mb-8">
          <Header title={'What Our Clients Say'} subTitle={'Some of our happy customers’ feedback'}></Header>
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-sm">Showing 9 reviews</p>
              <p className="text-2xl font-semibold">
                Average rating: <span className="text-yellow-500">4.4</span>/5
              </p>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <button className="px-3 py-1 border border-blue-500 rounded-md text-sm">Sort: Most recent</button>
              <button className="px-3 py-1 bg-blue-600 rounded-md text-sm text-white">Write a review</button>
            </div>
          </div>

          {/* Reviews Grid */}
          <ReviewCard reviews={reviews} />

          <footer className="mt-6 text-center text-sm">
            Showing 1–9 of 9 reviews
          </footer>
        </section>


      </div>
    </div>

  );
}
