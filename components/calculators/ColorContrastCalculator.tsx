
import React, { useState, useMemo } from 'react';

// Helper functions for color conversion and contrast calculation
const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
    } : null;
};

const getLuminance = (r: number, g: number, b: number) => {
    const a = [r, g, b].map(v => {
        v /= 255;
        return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return a[0] * 0.2126 + a[1] * 0.7152 + a[2] * 0.0722;
};

const getContrast = (rgb1: {r:number,g:number,b:number}, rgb2: {r:number,g:number,b:number}) => {
    const lum1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
    const lum2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);
    const brightest = Math.max(lum1, lum2);
    const darkest = Math.min(lum1, lum2);
    return (brightest + 0.05) / (darkest + 0.05);
};

const Checkmark: React.FC<{ passed: boolean }> = ({ passed }) => (
    <span className={passed ? 'text-green-500 dark:text-green-400' : 'text-red-500 dark:text-red-400'}>
        {passed ? '✓ Pass' : '✗ Fail'}
    </span>
);


export const ColorContrastCalculator: React.FC = () => {
    const [textColor, setTextColor] = useState('#FFFFFF');
    const [bgColor, setBgColor] = useState('#EC4899'); // A pink color

    const result = useMemo(() => {
        const textRgb = hexToRgb(textColor);
        const bgRgb = hexToRgb(bgColor);
        if (!textRgb || !bgRgb) return null;

        const ratio = getContrast(textRgb, bgRgb);
        return {
            ratio: ratio.toFixed(2),
            aaNormal: ratio >= 4.5,
            aaLarge: ratio >= 3,
            aaaNormal: ratio >= 7,
            aaaLarge: ratio >= 4.5,
        };
    }, [textColor, bgColor]);

    const handleTextColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newColor = e.target.value.toUpperCase();
        if (/^#[0-9A-F]{0,6}$/i.test(newColor)) {
            setTextColor(newColor);
        }
    };
    
    const handleBgColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newColor = e.target.value.toUpperCase();
        if (/^#[0-9A-F]{0,6}$/i.test(newColor)) {
            setBgColor(newColor);
        }
    };

    return (
        <div className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="w-full sm:w-1/2">
                    <label htmlFor="textColor" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Text Color</label>
                    <div className="flex items-center">
                        <input type="color" id="textColorPicker" value={textColor} onChange={e => setTextColor(e.target.value)} className="w-12 h-12 p-1 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-l-md cursor-pointer" aria-label="Text color picker"/>
                        <input type="text" id="textColor" value={textColor} onChange={handleTextColorChange} className="w-full h-12 bg-gray-100 dark:bg-gray-700 border-t border-b border-r border-gray-300 dark:border-gray-600 rounded-r-md p-2 text-gray-900 dark:text-white font-mono" />
                    </div>
                </div>
                 <div className="w-full sm:w-1/2">
                    <label htmlFor="bgColor" className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">Background Color</label>
                    <div className="flex items-center">
                        <input type="color" id="bgColorPicker" value={bgColor} onChange={e => setBgColor(e.target.value)} className="w-12 h-12 p-1 bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-l-md cursor-pointer" aria-label="Background color picker" />
                        <input type="text" id="bgColor" value={bgColor} onChange={handleBgColorChange} className="w-full h-12 bg-gray-100 dark:bg-gray-700 border-t border-b border-r border-gray-300 dark:border-gray-600 rounded-r-md p-2 text-gray-900 dark:text-white font-mono" />
                    </div>
                </div>
            </div>
             <div className="p-8 rounded-lg text-center transition-colors duration-200" style={{ backgroundColor: bgColor, color: textColor }}>
                <h3 className="text-3xl font-bold">Aa</h3>
                <p>The quick brown fox jumps over the lazy dog.</p>
                 <p className="font-bold mt-2">This is some large text (18pt/24px bold).</p>
            </div>
            {result && (
                <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg space-y-3">
                    <div className="text-center">
                        <p className="text-gray-600 dark:text-gray-400">Contrast Ratio</p>
                        <p className="text-4xl font-bold text-pink-600 dark:text-pink-400">{result.ratio}:1</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-3 border-t border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200">
                        <p>Normal Text (AA): <Checkmark passed={result.aaNormal} /></p>
                        <p>Large Text (AA): <Checkmark passed={result.aaLarge} /></p>
                        <p>Normal Text (AAA): <Checkmark passed={result.aaaNormal} /></p>
                        <p>Large Text (AAA): <Checkmark passed={result.aaaLarge} /></p>
                    </div>
                </div>
            )}
        </div>
    );
};
      