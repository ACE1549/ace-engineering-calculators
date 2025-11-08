import React from 'react';
import { PowerCalculator } from '../components/calculators/PowerCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runPowerCalculatorTests = () => describe('PowerCalculator', () => {
    it('calculates power correctly', async () => {
        await render(<PowerCalculator />);
        const voltageInput = getByLabelText('Voltage (V)');
        const currentInput = getByLabelText('Current (A)');
        
        fireEvent(voltageInput, 'change', { target: { value: '12' } });
        fireEvent(currentInput, 'change', { target: { value: '2' } });
        
        const result = getByText(/24.0000/);
        expect(result.textContent).toContain('24.0000');
        expect(getByText('W').textContent).toBe('W');
    });
    
    it('calculates voltage correctly', async () => {
        await render(<PowerCalculator />);
        const targetSelect = document.querySelector('select')!;
        fireEvent(targetSelect, 'change', { target: { value: 'voltage' } });

        const powerInput = getByLabelText('Power (W)');
        const currentInput = getByLabelText('Current (A)');
        
        fireEvent(powerInput, 'change', { target: { value: '144' } });
        fireEvent(currentInput, 'change', { target: { value: '12' } });
        
        const result = getByText(/12.0000/);
        expect(result.textContent).toContain('12.0000');
        expect(getByText('V').textContent).toBe('V');
    });
    
    it('calculates current correctly', async () => {
        await render(<PowerCalculator />);
        const targetSelect = document.querySelector('select')!;
        fireEvent(targetSelect, 'change', { target: { value: 'current' } });
        
        const powerInput = getByLabelText('Power (W)');
        const voltageInput = getByLabelText('Voltage (V)');
        
        fireEvent(powerInput, 'change', { target: { value: '500' } });
        fireEvent(voltageInput, 'change', { target: { value: '100' } });
        
        const result = getByText(/5.0000/);
        expect(result.textContent).toContain('5.0000');
        expect(getByText('A').textContent).toBe('A');
    });
});