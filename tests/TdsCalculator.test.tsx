
import React from 'react';
import { TdsCalculator } from '../components/calculators/TdsCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runTdsCalculatorTests = () => describe('TdsCalculator', () => {
    it('calculates TDS correctly', async () => {
        await render(<TdsCalculator />);
        const inputConductivity = getByLabelText(/Conductivity/);
        
        fireEvent(inputConductivity, 'change', { target: { value: '500' } });

        // 500 * 0.64 = 320
        const result = getByText(/320.0000/);
        expect(result.textContent).toContain('320.0000');
    });
});
