import React, { useState, useEffect } from 'react';

function Reviews({ theme }) {
    const [reviews, setReviews] = useState([]);
    const isDark = theme === 'dark';

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts/12/comments')
            .then(response => response.json())
            .then(data => setReviews(data))
            .catch(error => console.error('Error fetching reviews:', error));
    }, []);

    return (
        <section className="mt-8 md:mt-10">
            <h2 className={`${isDark ? 'text-blue-300 border-blue-300' : 'text-[#436ea3] border-[#436ea3]'} font-bold text-[1.4rem] uppercase border-b-[2.5px] pb-1 mb-5 md:mb-6`}>
                ВІДГУКИ
            </h2>
            <div className="space-y-4">
                {reviews.map((review) => (
                    <div key={review.id} className={`p-4 border rounded-md shadow-sm ${isDark ? 'bg-[#3b4141] border-neutral-600' : 'bg-neutral-50 border-neutral-200'}`}>
                        <h3 className={`font-semibold text-[1rem] mb-1 truncate ${isDark ? 'text-white' : 'text-neutral-800'}`}>{review.name}</h3>
                        <a href={`mailto:${review.email}`} className={`${isDark ? 'text-orange-300' : 'text-[#cc6633]'} text-[0.85rem] mb-2 inline-block hover:underline truncate w-full`}>
                            {review.email}
                        </a>
                        <p className={`text-[0.9rem] pr-2 ${isDark ? 'text-neutral-200' : 'text-neutral-600'}`}>"{review.body}"</p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Reviews;
