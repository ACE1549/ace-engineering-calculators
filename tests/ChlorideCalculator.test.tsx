
import React from 'react';
import { ChlorideCalculator } from '../components/calculators/ChlorideCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runChlorideCalculatorTests = () => describe('ChlorideCalculator', () => {
    it('calculates chloride correctly', async () => {
        await render(<ChlorideCalculator />);
        const inputA = getByLabelText(/Volume of AgNO₃/);
        const inputN = getByLabelText(/Normality of AgNO₃/);
        const inputML = getByLabelText(/Volume of Sample/);
        
        fireEvent(inputA, 'change', { target: { value: '10' } });
        fireEvent(inputN, 'change', { target: { value: '0.0141' } });
        fireEvent(inputML, 'change', { target: { value: '100' } });

        // (10 * 0.0141 * 35.45 * 1000) / 100 = 49.9845
        const result = getByText(/49.9845/);
        expect(result.textContent).toContain('49.9845');
    });
});
