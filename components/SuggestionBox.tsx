import React, { useState } from 'react';
import { triggerHapticFeedback } from '../utils/haptics';

export const SuggestionBox: React.FC = () => {
    const [suggestion, setSuggestion] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (suggestion.trim() === '') return;

        triggerHapticFeedback(50);
        
        const subject = encodeURIComponent("Suggestion/Feedback for ACE & GRACE Calculators");
        const body = encodeURIComponent(suggestion);
        // This will open the user's default email client
        window.location.href = `mailto:info@ace-grace.net?subject=${subject}&body=${body}`;

        setSubmitted(true);
        setSuggestion('');

        // Reset the form after a delay, allowing the user to see the confirmation.
        setTimeout(() => {
            setSubmitted(false);
        }, 5000);
    };

    return (
        <div className="bg-gray-100 dark:bg-slate-800/50 p-6 rounded-lg h-full">
            <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-3">Have a Suggestion?</h3>
            {submitted ? (
                <div className="text-center py-4 text-gray-700 dark:text-gray-300">
                    <p>Thank you! Your email client has been opened. You will receive an automated acknowledgment shortly.</p>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-3">
                    <textarea
                        value={suggestion}
                        onChange={(e) => setSuggestion(e.target.value)}
                        placeholder="Suggest a new calculator or feature..."
                        className="w-full bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md p-2 text-gray-900 dark:text-white focus:ring-2 focus:ring-sky-500 h-20 resize-none"
                        aria-label="Suggestion box"
                    />
                    <button
                        type="submit"
                        className="w-full bg-sky-600 hover:bg-sky-500 text-white font-semibold py-2 px-4 rounded-lg transition-colors disabled:bg-gray-400 dark:disabled:bg-gray-500 disabled:cursor-not-allowed"
                        disabled={!suggestion.trim()}
                    >
                        Submit via Email
                    </button>
                </form>
            )}
        </div>
    );
};