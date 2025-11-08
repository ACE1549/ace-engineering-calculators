
import React from 'react';
import { TanCalculator } from '../components/calculators/TanCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runTanCalculatorTests = () => describe('TanCalculator', () => {
    it('calculates TAN correctly', async () => {
        await render(<TanCalculator />);
        const inputA = getByLabelText(/Volume of KOH Titrant/);
        const inputN = getByLabelText(/Normality of KOH Titrant/);
        const inputW = getByLabelText(/Weight of Sample/);
        
        fireEvent(inputA, 'change', { target: { value: '1.5' } });
        fireEvent(inputN, 'change', { target: { value: '0.1' } });
        fireEvent(inputW, 'change', { target: { value: '20' } });

        // (1.5 * 0.1 * 56.1) / 20 = 0.42075
        const result = getByText(/0.4208/);
        expect(result.textContent).toContain('0.4208');
    });
});
