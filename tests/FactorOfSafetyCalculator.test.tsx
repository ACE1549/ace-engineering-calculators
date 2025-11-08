import React from 'react';
import { FactorOfSafetyCalculator } from '../components/calculators/FactorOfSafetyCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runFactorOfSafetyCalculatorTests = () => describe('FactorOfSafetyCalculator', () => {
    
    it('calculates FOS correctly', async () => {
        await render(<FactorOfSafetyCalculator />);
        fireEvent(getByLabelText(/Ultimate Stress/), 'change', { target: { value: '400' } });
        fireEvent(getByLabelText(/Working \/ Allowable Stress/), 'change', { target: { value: '100' } });
        
        // 400 / 100 = 4
        expect(getByText(/4.0000/).textContent).toContain('4.0000');
    });

    it('calculates Ultimate Stress correctly', async () => {
        await render(<FactorOfSafetyCalculator />);
        const targetSelect = document.querySelector('select')!;
        fireEvent(targetSelect, 'change', { target: { value: 'ultimate' } });

        fireEvent(getByLabelText(/Working \/ Allowable Stress/), 'change', { target: { value: '150' } });
        fireEvent(getByLabelText(/Factor of Safety/), 'change', { target: { value: '2.5' } });
        
        // 2.5 * 150 = 375
        expect(getByText(/375.0000/).textContent).toContain('375.0000');
    });

    it('calculates Working Stress correctly', async () => {
        await render(<FactorOfSafetyCalculator />);
        const targetSelect = document.querySelector('select')!;
        fireEvent(targetSelect, 'change', { target: { value: 'working' } });

        fireEvent(getByLabelText(/Ultimate Stress/), 'change', { target: { value: '500' } });
        fireEvent(getByLabelText(/Factor of Safety/), 'change', { target: { value: '2' } });
        
        // 500 / 2 = 250
        expect(getByText(/250.0000/).textContent).toContain('250.0000');
    });
});
