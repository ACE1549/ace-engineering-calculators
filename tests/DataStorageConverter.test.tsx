import React from 'react';
import { DataStorageConverter } from '../components/converters/DataStorageConverter';
import { it, describe, expect, render, fireEvent, getByLabelText } from './test-utils';

export const runDataStorageConverterTests = () => describe('DataStorageConverter', () => {
    it('converts megabytes to gigabytes correctly', async () => {
        await render(<DataStorageConverter />); // Default is 1024 MB to GB
        const toInput = getByLabelText('To') as HTMLInputElement;
        expect(toInput.value).toBe('1');
    });
    
    it('converts terabytes to bytes', async () => {
        await render(<DataStorageConverter />);
        const fromInput = getByLabelText('From');
        const toInput = getByLabelText('To') as HTMLInputElement;
        const selects = document.querySelectorAll('select');
        const fromSelect = selects[0];
        const toSelect = selects[1];
        
        fireEvent(fromSelect, 'change', { target: { value: 'terabyte' } });
        fireEvent(toSelect, 'change', { target: { value: 'byte' } });
        fireEvent(fromInput, 'change', { target: { value: '1' } });
        
        // 1024 ** 4
        expect(toInput.value).toBe('1099511627776');
    });
});
