import React from 'react';
import { PlanckEquationCalculator } from '../components/calculators/chemistry/PlanckEquationCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runPlanckEquationCalculatorTests = () => describe('PlanckEquationCalculator', () => {
    
    it('calculates Energy from frequency', async () => {
        await render(<PlanckEquationCalculator />);
        fireEvent(getByLabelText(/Frequency/), 'change', { target: { value: '5e14' } });
        fireEvent(getByText('Solve'), 'click');
        
        // E = h*f = 6.626e-34 * 5e14 = 3.313e-19
        expect(getByText(/3.3130e-19 J/)).not.toBeNull();
    });

    it('calculates Wavelength from energy', async () => {
        await render(<PlanckEquationCalculator />);
        const targetSelect = document.querySelector('select')!;
        fireEvent(targetSelect, 'change', { target: { value: 'wavelength' } });
        fireEvent(getByLabelText(/Energy/), 'change', { target: { value: '4e-19' } });
        fireEvent(getByText('Solve'), 'click');
        
        // lambda = hc/E = (6.626e-34 * 3e8) / 4e-19 = 4.9695e-7 m = 497 nm
        expect(getByText(/4.9696e\+2 nm/)).not.toBeNull();
    });
});
