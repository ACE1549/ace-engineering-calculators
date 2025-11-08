import React from 'react';
import { LengthConverter } from '../components/converters/LengthConverter';
import { it, describe, expect, render, fireEvent, getByLabelText } from './test-utils';

export const runLengthConverterTests = () => describe('LengthConverter', () => {
    it('converts meters to feet correctly', async () => {
        await render(<LengthConverter />);
        const fromInput = getByLabelText('From');
        const toInput = getByLabelText('To') as HTMLInputElement;

        fireEvent(fromInput, 'change', { target: { value: '1' } });
        
        expect(toInput.value).toBe('3.280840');
    });

    it('swaps units and converts correctly', async () => {
        await render(<LengthConverter />);
        const fromInput = getByLabelText('From');
        const toInput = getByLabelText('To') as HTMLInputElement;
        const swapButton = document.querySelector('button[aria-label="Swap units"]')!;
        const selects = document.querySelectorAll('select');
        const fromSelect = selects[0];
        const toSelect = selects[1];
        
        fireEvent(fromInput, 'change', { target: { value: '1' } });
        expect(toInput.value).toBe('3.280840'); // 1m to feet

        fireEvent(swapButton, 'click');

        expect((fromSelect as HTMLSelectElement).value).toBe('feet');
        expect((toSelect as HTMLSelectElement).value).toBe('meters');
        
        fireEvent(fromInput, 'change', { target: { value: '3.28084' } });
        expect(toInput.value).toBe('1.000000');
    });

    it('converts kilometers to miles', async () => {
        await render(<LengthConverter />);
        const fromInput = getByLabelText('From');
        const toInput = getByLabelText('To') as HTMLInputElement;
        const selects = document.querySelectorAll('select');
        const fromSelect = selects[0];
        const toSelect = selects[1];

        fireEvent(fromSelect, 'change', { target: { value: 'kilometers' } });
        fireEvent(toSelect, 'change', { target: { value: 'miles' } });
        fireEvent(fromInput, 'change', { target: { value: '10' } });

        expect(toInput.value).toBe('6.213727');
    });
});
