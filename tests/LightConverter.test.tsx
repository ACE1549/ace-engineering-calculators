
import React from 'react';
import { LightConverter } from '../components/converters/LightConverter';
import { it, describe, expect, render, fireEvent, getByLabelText } from './test-utils';

export const runLightConverterTests = () => describe('LightConverter', () => {
    it('converts lux to foot-candle correctly', async () => {
        await render(<LightConverter />);
        const toInput = getByLabelText('To') as HTMLInputElement;
        expect(toInput.value).toBe('9.29023');
    });
    
    it('converts foot-candle to lux', async () => {
        await render(<LightConverter />);
        const fromInput = getByLabelText('From');
        const toInput = getByLabelText('To') as HTMLInputElement;
        const selects = document.querySelectorAll('select');
        const fromSelect = selects[0];
        const toSelect = selects[1];
        
        fireEvent(fromSelect, 'change', { target: { value: 'foot_candle' } });
        fireEvent(toSelect, 'change', { target: { value: 'lux' } });
        fireEvent(fromInput, 'change', { target: { value: '10' } });
        
        expect(toInput.value).toBe('1.07640');
    });
});
