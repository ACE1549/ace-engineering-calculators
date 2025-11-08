
import React from 'react';

interface Step {
    title: string;
    content: React.ReactNode;
}

interface StepByStepSolutionProps {
    steps: Step[];
}

export const StepByStepSolution: React.FC<StepByStepSolutionProps> = ({ steps }) => {
    if (!steps || steps.length === 0) {
        return null;
    }

    return (
        <div className="mt-6 border-t border-gray-700 pt-4">
            <details className="group">
                <summary className="cursor-pointer list-none flex items-center justify-between font-medium text-gray-300 hover:text-white">
                    <h3 className="text-lg">Step-by-Step Solution</h3>
                    <span className="transition-transform transform group-open:rotate-180">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </span>
                </summary>
                <div className="mt-4 space-y-4 bg-gray-900/50 p-4 rounded-md text-left">
                    {steps.map((step, index) => (
                        <div key={index} className="border-b border-gray-700/50 pb-3 last:border-b-0">
                            <h4 className="font-semibold text-rose-400 mb-1">{step.title}</h4>
                            <div className="text-gray-300 font-mono text-sm leading-relaxed whitespace-pre-wrap">{step.content}</div>
                        </div>
                    ))}
                </div>
            </details>
        </div>
    );
};
