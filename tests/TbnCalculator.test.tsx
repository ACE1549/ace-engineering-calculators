
import React from 'react';
import { TbnCalculator } from '../components/calculators/TbnCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runTbnCalculatorTests = () => describe('TbnCalculator', () => {
    it('calculates TBN correctly', async () => {
        await render(<TbnCalculator />);
        const inputA = getByLabelText(/Volume of Acid Titrant/);
        const inputN = getByLabelText(/Normality of Acid Titrant/);
        const inputW = getByLabelText(/Weight of Sample/);
        
        fireEvent(inputA, 'change', { target: { value: '5.0' } });
        fireEvent(inputN, 'change', { target: { value: '0.1' } });
        fireEvent(inputW, 'change', { target: { value: '2' } });

        // (5.0 * 0.1 * 56.1) / 2 = 14.025
        const result = getByText(/14.0250/);
        expect(result.textContent).toContain('14.0250');
    });
});
