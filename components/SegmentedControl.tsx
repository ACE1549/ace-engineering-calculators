import React, { useRef, useEffect, useState } from 'react';
import { triggerHapticFeedback } from '../utils/haptics';

interface SegmentedControlProps {
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  colorClass?: string;
  disabled?: boolean;
}

export const SegmentedControl: React.FC<SegmentedControlProps> = ({ options, value, onChange, colorClass = 'bg-cyan-600', disabled = false }) => {
  const [sliderStyle, setSliderStyle] = useState({});
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const selectedIndex = options.findIndex(opt => opt.value === value);
    const selectedButton = buttonRefs.current[selectedIndex];

    if (selectedButton && containerRef.current) {
        // We use requestAnimationFrame to ensure the browser has painted the elements
        // before we try to measure them, preventing layout inconsistencies.
        requestAnimationFrame(() => {
            if (selectedButton && containerRef.current) {
                const containerRect = containerRef.current.getBoundingClientRect();
                const buttonRect = selectedButton.getBoundingClientRect();
                setSliderStyle({
                    left: buttonRect.left - containerRect.left,
                    width: buttonRect.width,
                });
            }
        });
    }
  }, [value, options]);
  
  const containerClasses = `relative flex w-auto bg-gray-200 dark:bg-gray-700 p-1 rounded-lg shrink-0 ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`;

  return (
    <div ref={containerRef} className={containerClasses}>
      <div 
        className={`absolute top-1 bottom-1 ${colorClass} rounded-md shadow-md transition-all duration-300 ease-in-out`} 
        style={sliderStyle}
      />
      {options.map((option, index) => (
        <button
          key={option.value}
          // FIX: The ref callback should not return a value. An arrow function with an expression body returns the result of the expression. Using a block body `{}` ensures a void return type, which satisfies the `Ref` type.
          ref={el => { buttonRefs.current[index] = el; }}
          onClick={() => {
            if (disabled) return;
            triggerHapticFeedback(30);
            onChange(option.value);
          }}
          disabled={disabled}
          className={`relative z-10 flex-1 py-1.5 px-3 text-sm font-semibold transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-700 focus:ring-cyan-500 rounded-md ${
            value === option.value ? 'text-white' : 'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white'
          } ${disabled ? 'cursor-not-allowed' : ''}`}
          aria-pressed={value === option.value}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
};