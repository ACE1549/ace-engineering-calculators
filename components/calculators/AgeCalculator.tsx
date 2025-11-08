import React, { useState } from 'react';
import { triggerHapticFeedback } from '../../utils/haptics';
import { ResetIcon } from '../icons/ResetIcon';

interface AgeResult {
    years: number;
    months: number;
    days: number;
    error: string | null;
}

function getTodayISO() {
    const today = new Date();
    today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
    return today.toISOString().split('T')[0];
}

const initialBirthDate = '1950-01-01';

export const AgeCalculator: React.FC = () => {
    const [birthDate, setBirthDate] = useState(initialBirthDate);
    const [calculatedAge, setCalculatedAge] = useState<AgeResult | null>(null);

    const calculateAge = (dobString: string): AgeResult => {
        if (!dobString) {
            return { years: 0, months: 0, days: 0, error: "Please select a valid date." };
        }
        
        const today = new Date();
        const dob = new Date(dobString);

        if (dob > today) {
            return { years: 0, months: 0, days: 0, error: "Birth date cannot be in the future." };
        }
        
        let years = today.getFullYear() - dob.getFullYear();
        let months = today.getMonth() - dob.getMonth();
        let days = today.getDate() - dob.getDate();
        
        if (days < 0) {
            months--;
            const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
            days += lastMonth.getDate();
        }
        
        if (months < 0) {
            years--;
            months += 12;
        }

        return { years, months, days, error: null };
    };

    const handleCalculate = () => {
        triggerHapticFeedback(70);
        const result = calculateAge(birthDate);
        setCalculatedAge(result);
    };

    const handleReset = () => {
        triggerHapticFeedback(40);
        setBirthDate(initialBirthDate);
        setCalculatedAge(null);
    };

    return (
        <div className="space-y-4">
            <div>
                <label htmlFor="birthDate" className="block text-sm font-medium text-gray-400 mb-1">Enter Your Date of Birth</label>
                <input
                    type="date"
                    id="birthDate"
                    value={birthDate}
                    onChange={e => setBirthDate(e.target.value)}
                    max={getTodayISO()}
                    className="w-full bg-gray-700 border border-gray-600 rounded-md p-2 text-white focus:ring-2 focus:ring-purple-500"
                />
            </div>
            
            <div className="flex justify-between items-center pt-2">
                 <button
                    onClick={handleCalculate}
                    className="w-full bg-purple-600 hover:bg-purple-500 text-white font-semibold py-2 px-4 rounded-lg transition-colors"
                >
                    Calculate Age
                </button>
                <button
                    onClick={handleReset}
                    className="flex items-center space-x-2 bg-purple-700 hover:bg-purple-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors ml-4"
                >
                    <ResetIcon className="h-4 w-4" />
                    <span>Reset</span>
                </button>
            </div>
            
            {calculatedAge ? (
                calculatedAge.error ? (
                     <div className="bg-red-900/50 p-4 rounded-lg text-center">
                        <p className="text-red-400">{calculatedAge.error}</p>
                    </div>
                ) : (
                    <div className="bg-gray-800 p-4 rounded-lg mt-4 text-center">
                        <p className="text-gray-400 mb-2">Calculated Age</p>
                        <div className="flex justify-around items-baseline">
                            <div>
                                <p className="text-4xl font-bold text-purple-400">{calculatedAge.years}</p>
                                <p className="text-gray-400">Years</p>
                            </div>
                            <div>
                                <p className="text-4xl font-bold text-purple-400">{calculatedAge.months}</p>
                                <p className="text-gray-400">Months</p>
                            </div>
                            <div>
                                <p className="text-4xl font-bold text-purple-400">{calculatedAge.days}</p>
                                <p className="text-gray-400">Days</p>
                            </div>
                        </div>
                    </div>
                )
            ) : null}
        </div>
    );
};
