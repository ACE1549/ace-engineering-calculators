
import React, { useState, useMemo } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';

const scales = {
    '1.200': 'Minor Third',
    '1.250': 'Major Third',
    '1.333': 'Perfect Fourth',
    '1.414': 'Augmented Fourth',
    '1.500': 'Perfect Fifth',
    '1.618': 'Golden Ratio',
};

export const TypographyScaleCalculator: React.FC = () => {
    const [baseSize, setBaseSize] = useState('16');
    const [ratio, setRatio] = useState('1.333');
    const [error, setError] = useState('');

    const handleBaseSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target;
        setBaseSize(value);
        const numValue = parseFloat(value);
        if (value.trim() !== '' && (isNaN(numValue) || numValue <= 0)) {
            setError('Base size must be positive.');
        } else {
            setError('');
        }
    };

    const scale = useMemo(() => {
        if (error) return [];
        const base = parseFloat(baseSize);
        const r = parseFloat(ratio);
        if (isNaN(base) || base <= 0 || isNaN(r)) return [];

        return [
            { level: 'p (base)', size: base },
            { level: 'h6', size: base * r },
            { level: 'h5', size: base * r * r },
            { level: 'h4', size: base * r * r * r },
            { level: 'h3', size: base * r * r * r * r },
            { level: 'h2', size: base * r * r * r * r * r },
            { level: 'h1', size: base * r * r * r * r * r * r },
        ].reverse();

    }, [baseSize, ratio, error]);

    return (
        <div className="space-y-4">
            <div className="flex space-x-4">
                <div className="w-1/2">
                    <label htmlFor="baseSize" className="block text-sm text-gray-400 mb-1">Base Size (px)</label>
                    <input type="number" id="baseSize" value={baseSize} onChange={handleBaseSizeChange} className={`w-full bg-gray-700 p-2 rounded focus:ring-2 ${error ? 'border-red-500 focus:ring-pink-500' : 'border-gray-600 focus:ring-pink-500'}`} />
                    {error && <p className="text-red-400 text-sm mt-1">{error}</p>}
                </div>
                <div className="w-1/2">
                    <label htmlFor="ratio" className="block text-sm text-gray-400 mb-1">Scale Ratio</label>
                    <select id="ratio" value={ratio} onChange={e => { triggerHapticFeedback(30); setRatio(e.target.value); }} className="w-full bg-gray-700 p-2 rounded focus:ring-2 focus:ring-pink-500 h-11 border-gray-600">
                        {Object.entries(scales).map(([value, name]) => (
                            <option key={value} value={value}>{name} ({value})</option>
                        ))}
                    </select>
                </div>
            </div>
            <div className="bg-gray-800 p-4 rounded-lg space-y-3">
                {scale.map(({ level, size }) => (
                    <div key={level} className="flex items-baseline border-b border-gray-700 pb-2">
                        <span className="text-gray-400 w-24">{level}</span>
                        <span className="font-bold text-pink-300" style={{ fontSize: `${size}px` }}>Aa</span>
                        <span className="ml-auto text-sm text-gray-300">{size.toFixed(2)}px</span>
                    </div>
                ))}
            </div>
        </div>
    );
};
