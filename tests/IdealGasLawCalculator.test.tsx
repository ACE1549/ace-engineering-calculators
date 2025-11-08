import React from 'react';
import { IdealGasLawCalculator } from '../components/calculators/chemistry/IdealGasLawCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runIdealGasLawCalculatorTests = () => describe('IdealGasLawCalculator', () => {
    
    it('calculates Pressure (P) correctly', async () => {
        await render(<IdealGasLawCalculator />);
        fireEvent(getByLabelText(/Moles/), 'change', { target: { value: '1' } });
        fireEvent(getByLabelText(/Temperature/), 'change', { target: { value: '273.15' } });
        fireEvent(getByLabelText(/Volume/), 'change', { target: { value: '0.0224' } }); // STP
        
        // P = (1 * 8.314 * 273.15) / 0.0224 = 101325 Pa (1 atm)
        expect(getByText(/101325/).textContent).toContain('101325');
    });

    it('calculates Volume (V) correctly', async () => {
        await render(<IdealGasLawCalculator />);
        const targetSelect = document.querySelector('select')!;
        fireEvent(targetSelect, 'change', { target: { value: 'V' } });

        fireEvent(getByLabelText(/Moles/), 'change', { target: { value: '1' } });
        fireEvent(getByLabelText(/Temperature/), 'change', { target: { value: '273.15' } });
        fireEvent(getByLabelText(/Pressure/), 'change', { target: { value: '101325' } });
        
        // V = (1 * 8.314 * 273.15) / 101325 = 0.0224 m³
        expect(getByText(/0.0224/).textContent).toContain('0.0224');
    });
});
