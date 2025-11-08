
import React from 'react';
import { MgLToPpmConverter } from '../components/converters/MgLToPpmConverter';
import { it, describe, expect, render, fireEvent, getByLabelText } from './test-utils';

export const runMgLToPpmConverterTests = () => describe('MgLToPpmConverter', () => {
    it('converts mg/L to ppm correctly', async () => {
        await render(<MgLToPpmConverter />);
        const fromInput = getByLabelText('From');
        const toInput = getByLabelText('To') as HTMLInputElement;

        fireEvent(fromInput, 'change', { target: { value: '150' } });
        
        expect(toInput.value).toBe('150');
    });

    it('swaps units and converts correctly', async () => {
        await render(<MgLToPpmConverter />);
        const fromInput = getByLabelText('From');
        const toInput = getByLabelText('To') as HTMLInputElement;
        const swapButton = document.querySelector('button[aria-label="Swap units"]')!;
        const selects = document.querySelectorAll('select');
        const fromSelect = selects[0];
        const toSelect = selects[1];
        
        fireEvent(fromInput, 'change', { target: { value: '150' } });
        expect(toInput.value).toBe('150'); 

        fireEvent(swapButton, 'click');

        expect((fromSelect as HTMLSelectElement).value).toBe('ppm');
        expect((toSelect as HTMLSelectElement).value).toBe('mgl');
        
        fireEvent(fromInput, 'change', { target: { value: '200' } });
        expect(toInput.value).toBe('200');
    });
});
