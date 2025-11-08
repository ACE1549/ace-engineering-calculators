
import React from 'react';
import { TotalHardnessCalculator } from '../components/calculators/TotalHardnessCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runTotalHardnessCalculatorTests = () => describe('TotalHardnessCalculator', () => {
    it('calculates hardness correctly', async () => {
        await render(<TotalHardnessCalculator />);
        const inputA = getByLabelText(/Volume of EDTA/);
        const inputB = getByLabelText(/Molarity of EDTA/);
        const inputML = getByLabelText(/Volume of Sample/);
        
        fireEvent(inputA, 'change', { target: { value: '15' } });
        fireEvent(inputB, 'change', { target: { value: '0.01' } });
        fireEvent(inputML, 'change', { target: { value: '50' } });

        // (15 * 0.01 * 1000) / 50 = 3
        const result = getByText(/3.0000/);
        expect(result.textContent).toContain('3.0000');
    });
});
