
import React from 'react';
import { SulphateCalculator } from '../components/calculators/SulphateCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runSulphateCalculatorTests = () => describe('SulphateCalculator', () => {
    it('calculates sulphate correctly', async () => {
        await render(<SulphateCalculator />);
        const inputA = getByLabelText(/Reading/);
        const inputML = getByLabelText(/Volume of Sample/);
        
        fireEvent(inputA, 'change', { target: { value: '0.5' } });
        fireEvent(inputML, 'change', { target: { value: '100' } });

        // (0.5 * 48000) / 100 = 240
        const result = getByText(/240.0000/);
        expect(result.textContent).toContain('240.0000');
    });
});
