
import React from 'react';

export const DoublePendulum: React.FC = () => {
    return (
        <div className="space-y-4">
            <p className="text-gray-300">
                A double pendulum is one of the simplest physical systems that exhibits chaotic behavior. Its motion is highly sensitive to the starting conditions and cannot be described by a simple formula.
            </p>
            <p className="text-gray-300">
                Because it doesn't have a straightforward "solution" like other calculators, this tool originally provided an AI-generated explanation of this phenomenon.
            </p>
            <div className="bg-gray-800 p-4 rounded-lg text-center">
                <p className="text-gray-400">The AI-powered explanation for this component has been removed for stability.</p>
            </div>
        </div>
    );
};
