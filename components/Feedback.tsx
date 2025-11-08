import React, { useState, useEffect } from 'react';
import { StarIcon } from './icons/StarIcon';
import { triggerHapticFeedback } from '../utils/haptics';

export const Feedback: React.FC = () => {
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [submitted, setSubmitted] = useState(false);

    useEffect(() => {
        const savedRating = localStorage.getItem('feedbackRating');
        if (savedRating) {
            setRating(parseInt(savedRating, 10));
            setSubmitted(true);
        }
    }, []);

    const handleRating = (rate: number) => {
        triggerHapticFeedback(50);
        setRating(rate);
        setSubmitted(true);
        localStorage.setItem('feedbackRating', rate.toString());
    };

    return (
        <div className="bg-gray-100 dark:bg-slate-800/50 p-6 rounded-lg h-full">
            <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-3">Rate Your Experience</h3>
            {submitted ? (
                <div className="text-center py-4">
                    <p className="text-gray-700 dark:text-gray-300">Thanks for your feedback!</p>
                    <div className="flex justify-center mt-2">
                        {[...Array(5)].map((_, index) => (
                            <StarIcon key={index} isFilled={index < rating} className="w-6 h-6 text-amber-500 dark:text-amber-400" />
                        ))}
                    </div>
                </div>
            ) : (
                <div className="flex items-center justify-center space-x-2">
                    {[...Array(5)].map((_, index) => {
                        const rate = index + 1;
                        return (
                            <button
                                key={rate}
                                onClick={() => handleRating(rate)}
                                onMouseEnter={() => setHoverRating(rate)}
                                onMouseLeave={() => setHoverRating(0)}
                                className="focus:outline-none"
                                aria-label={`Rate ${rate} out of 5 stars`}
                            >
                                <StarIcon
                                    isFilled={rate <= (hoverRating || rating)}
                                    className="w-8 h-8 text-amber-500 dark:text-amber-400 transition-transform duration-200 hover:scale-125"
                                />
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
};