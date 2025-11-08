
import React from 'react';
import { PHCalculator } from '../components/calculators/PHCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runPHCalculatorTests = () => describe('PHCalculator', () => {
    it('calculates pH correctly', async () => {
        await render(<PHCalculator />);
        const inputH = getByLabelText(/H⁺/);
        
        fireEvent(inputH, 'change', { target: { value: '0.0001' } });

        // -log10(0.0001) = 4
        const result = getByText(/4.0000/);
        expect(result.textContent).toContain('4.0000');
    });
});
