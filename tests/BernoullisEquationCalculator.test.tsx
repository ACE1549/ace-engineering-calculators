import React from 'react';
import { BernoullisEquationCalculator } from '../components/calculators/BernoullisEquationCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runBernoullisEquationCalculatorTests = () => describe('BernoullisEquationCalculator', () => {
    
    const fillInputs = () => {
        fireEvent(getByLabelText(/P₁/), 'change', { target: { value: '100000' } });
        fireEvent(getByLabelText(/v₁/), 'change', { target: { value: '10' } });
        fireEvent(getByLabelText(/h₁/), 'change', { target: { value: '5' } });
        fireEvent(getByLabelText(/v₂/), 'change', { target: { value: '20' } });
        fireEvent(getByLabelText(/h₂/), 'change', { target: { value: '2' } });
    };

    it('calculates P₂ correctly', async () => {
        await render(<BernoullisEquationCalculator />);
        const targetSelect = document.querySelector('select')!;
        fireEvent(targetSelect, 'change', { target: { value: 'P2' } });
        fillInputs();
        
        // P2 = 100000 + 0.5*1000*(10^2 - 20^2) + 1000*9.81*(5-2)
        // P2 = 100000 - 150000 + 29430 = -20570
        expect(getByText(/-20570.0000/).textContent).toContain('-20570.0000');
    });

    it('calculates v₂ correctly', async () => {
        await render(<BernoullisEquationCalculator />);
        const targetSelect = document.querySelector('select')!;
        fireEvent(targetSelect, 'change', { target: { value: 'v2' } });

        fireEvent(getByLabelText(/P₁/), 'change', { target: { value: '150000' } });
        fireEvent(getByLabelText(/v₁/), 'change', { target: { value: '10' } });
        fireEvent(getByLabelText(/h₁/), 'change', { target: { value: '5' } });
        fireEvent(getByLabelText(/P₂/), 'change', { target: { value: '100000' } });
        fireEvent(getByLabelText(/h₂/), 'change', { target: { value: '2' } });

        // v2^2 = 10^2 + (2/1000)*(150000-100000) + 2*9.81*(5-2)
        // v2^2 = 100 + 100 + 58.86 = 258.86
        // v2 = sqrt(258.86) = 16.089
        expect(getByText(/16.0891/).textContent).toContain('16.0891');
    });
});
