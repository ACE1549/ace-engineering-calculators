
import React from 'react';
import { TemperatureConverter } from '../components/converters/TemperatureConverter';
import { it, describe, expect, render, fireEvent, getByLabelText } from './test-utils';

export const runTemperatureConverterTests = () => describe('TemperatureConverter', () => {
    it('converts celsius to fahrenheit correctly', async () => {
        await render(<TemperatureConverter />);
        const toInput = getByLabelText('To') as HTMLInputElement;
        expect(toInput.value).toBe('32.00');
    });
    
    it('converts fahrenheit to kelvin', async () => {
        await render(<TemperatureConverter />);
        const fromInput = getByLabelText('From');
        const toInput = getByLabelText('To') as HTMLInputElement;
        const selects = document.querySelectorAll('select');
        const fromSelect = selects[0];
        const toSelect = selects[1];
        
        fireEvent(fromSelect, 'change', { target: { value: 'fahrenheit' } });
        fireEvent(toSelect, 'change', { target: { value: 'kelvin' } });
        fireEvent(fromInput, 'change', { target: { value: '32' } });
        
        expect(toInput.value).toBe('273.15');
    });
});
