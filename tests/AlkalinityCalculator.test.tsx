
import React from 'react';
import { AlkalinityCalculator } from '../components/calculators/AlkalinityCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runAlkalinityCalculatorTests = () => describe('AlkalinityCalculator', () => {
    it('calculates alkalinity correctly', async () => {
        await render(<AlkalinityCalculator />);
        const inputA = getByLabelText(/Volume of acid titrant/);
        const inputN = getByLabelText(/Normality of acid/);
        const inputML = getByLabelText(/Volume of Sample/);
        
        fireEvent(inputA, 'change', { target: { value: '5' } });
        fireEvent(inputN, 'change', { target: { value: '0.02' } });
        fireEvent(inputML, 'change', { target: { value: '50' } });

        // (5 * 0.02 * 50000) / 50 = 100
        const result = getByText(/100.0000/);
        expect(result.textContent).toContain('100.0000');
    });
});
