import React from 'react';
import { PowerConverter } from '../components/converters/PowerConverter';
import { it, describe, expect, render, fireEvent, getByLabelText } from './test-utils';

export const runPowerConverterTests = () => describe('PowerConverter', () => {
    it('converts watts to kilowatts correctly', async () => {
        await render(<PowerConverter />); // Default is 1000 W to kW
        const toInput = getByLabelText('To') as HTMLInputElement;
        expect(toInput.value).toBe('1');
    });
    
    it('converts horsepower to watts', async () => {
        await render(<PowerConverter />);
        const fromInput = getByLabelText('From');
        const toInput = getByLabelText('To') as HTMLInputElement;
        const selects = document.querySelectorAll('select');
        const fromSelect = selects[0];
        const toSelect = selects[1];
        
        fireEvent(fromSelect, 'change', { target: { value: 'hp_mechanical' } });
        fireEvent(toSelect, 'change', { target: { value: 'watt' } });
        fireEvent(fromInput, 'change', { target: { value: '1' } });
        
        expect(toInput.value).toBe('745.700000');
    });
});
