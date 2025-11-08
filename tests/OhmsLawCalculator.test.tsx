import React from 'react';
import { OhmsLawCalculator } from '../components/calculators/OhmsLawCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runOhmsLawCalculatorTests = () => describe('OhmsLawCalculator', () => {
    it('calculates voltage correctly', async () => {
        await render(<OhmsLawCalculator />);
        const currentInput = getByLabelText('Current (A)');
        const resistanceInput = getByLabelText('Resistance');
        
        fireEvent(currentInput, 'change', { target: { value: '2' } });
        fireEvent(resistanceInput, 'change', { target: { value: '6' } });
        
        const result = getByText(/12.0000/);
        expect(result.textContent).toContain('12.0000');
        expect(getByText('V').textContent).toBe('V');
    });
    
    it('calculates current correctly', async () => {
        await render(<OhmsLawCalculator />);
        const targetSelect = document.querySelector('select')!;
        fireEvent(targetSelect, 'change', { target: { value: 'current' } });

        const voltageInput = getByLabelText('Voltage (V)');
        const resistanceInput = getByLabelText('Resistance');
        
        fireEvent(voltageInput, 'change', { target: { value: '12' } });
        fireEvent(resistanceInput, 'change', { target: { value: '4' } });
        
        const result = getByText(/3.0000/);
        expect(result.textContent).toContain('3.0000');
        expect(getByText('A').textContent).toBe('A');
    });
    
    it('calculates resistance correctly', async () => {
        await render(<OhmsLawCalculator />);
        const targetSelect = document.querySelector('select')!;
        fireEvent(targetSelect, 'change', { target: { value: 'resistance' } });
        
        const voltageInput = getByLabelText('Voltage (V)');
        const currentInput = getByLabelText('Current (A)');
        
        fireEvent(voltageInput, 'change', { target: { value: '24' } });
        fireEvent(currentInput, 'change', { target: { value: '0.5' } });
        
        const result = getByText(/48.0000/);
        expect(result.textContent).toContain('48.0000');
        expect(getByText('Ω').textContent).toBe('Ω');
    });
});