import React from 'react';
import { ContinuityEquationCalculator } from '../components/calculators/ContinuityEquationCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runContinuityEquationCalculatorTests = () => describe('ContinuityEquationCalculator', () => {
    
    const fillInputs = () => {
        fireEvent(getByLabelText(/Area at point 1/), 'change', { target: { value: '2' } });
        fireEvent(getByLabelText(/Velocity at point 1/), 'change', { target: { value: '10' } });
        fireEvent(getByLabelText(/Area at point 2/), 'change', { target: { value: '1' } });
        fireEvent(getByLabelText(/Velocity at point 2/), 'change', { target: { value: '20' } });
    };

    it('calculates V₂ correctly', async () => {
        await render(<ContinuityEquationCalculator />);
        const targetSelect = document.querySelector('select')!;
        fireEvent(targetSelect, 'change', { target: { value: 'V2' } });
        
        fireEvent(getByLabelText(/Area at point 1/), 'change', { target: { value: '2' } });
        fireEvent(getByLabelText(/Velocity at point 1/), 'change', { target: { value: '10' } });
        fireEvent(getByLabelText(/Area at point 2/), 'change', { target: { value: '1' } });
        
        // (2 * 10) / 1 = 20
        expect(getByText(/20.0000/).textContent).toContain('20.0000');
    });

    it('calculates A₁ correctly', async () => {
        await render(<ContinuityEquationCalculator />);
        const targetSelect = document.querySelector('select')!;
        fireEvent(targetSelect, 'change', { target: { value: 'A1' } });
        
        fireEvent(getByLabelText(/Velocity at point 1/), 'change', { target: { value: '10' } });
        fireEvent(getByLabelText(/Area at point 2/), 'change', { target: { value: '1' } });
        fireEvent(getByLabelText(/Velocity at point 2/), 'change', { target: { value: '20' } });

        // (1 * 20) / 10 = 2
        expect(getByText(/2.0000/).textContent).toContain('2.0000');
    });
});
