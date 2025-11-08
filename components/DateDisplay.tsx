import React, { useState, useMemo } from 'react';
import { Calendar } from './Calendar';
import { triggerHapticFeedback } from '../utils/haptics';

export const DateDisplay: React.FC = () => {
    const [showModal, setShowModal] = useState(false);
    const currentDate = new Date(); // Only needs to be calculated on render, not every second

    const toggleModal = () => {
        triggerHapticFeedback(30);
        setShowModal(!showModal);
    };

    const timeZone = useMemo(() => {
        try {
            const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
            return tz.replace(/_/g, ' '); // Make it more readable
        } catch (e) {
            return 'Local Time'; // Fallback
        }
    }, []);

    const formattedDate = currentDate.toLocaleDateString([], {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });

    return (
        <>
            <div
                onClick={toggleModal}
                className="hidden sm:flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-800 rounded-lg cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors w-auto h-auto px-4 py-2"
            >
                <div className="text-lg font-semibold text-gray-600 dark:text-gray-400">
                    {formattedDate}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                    {timeZone}
                </div>
            </div>

            {showModal && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50"
                    onClick={toggleModal}
                >
                    <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl p-6 w-full max-w-lg border border-gray-200 dark:border-sky-800/60" onClick={(e) => e.stopPropagation()}>
                        <Calendar onClose={toggleModal} />
                    </div>
                </div>
            )}
        </>
    );
};