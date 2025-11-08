import React from 'react';
import { SpeedConverter } from '../components/converters/SpeedConverter';
import { it, describe, expect, render, fireEvent, getByLabelText } from './test-utils';

export const runSpeedConverterTests = () => describe('SpeedConverter', () => {
    it('converts km/h to mph correctly', async () => {
        await render(<SpeedConverter />); // Default is 100 km/h to mph
        const toInput = getByLabelText('To') as HTMLInputElement;
        // 100 km/h * (0.277778 m/s / km/h) / (0.44704 m/s / mph) = 62.1370 mph
        expect(toInput.value).toBe('62.1370');
    });
    
    it('converts m/s to km/h', async () => {
        await render(<SpeedConverter />);
        const fromInput = getByLabelText('From');
        const toInput = getByLabelText('To') as HTMLInputElement;
        const selects = document.querySelectorAll('select');
        const fromSelect = selects[0];
        const toSelect = selects[1];
        
        fireEvent(fromSelect, 'change', { target: { value: 'ms' } });
        fireEvent(toSelect, 'change', { target: { value: 'kmh' } });
        fireEvent(fromInput, 'change', { target: { value: '10' } });
        
        // 10 m/s / (0.277778 m/s / km/h) = 36.0000 km/h
        expect(toInput.value).toBe('36.0000');
    });
});