
import React from 'react';
import { TorqueConverter } from '../components/converters/TorqueConverter';
import { it, describe, expect, render, fireEvent, getByLabelText } from './test-utils';

export const runTorqueConverterTests = () => describe('TorqueConverter', () => {
    it('converts N·m to ft·lbf correctly', async () => {
        await render(<TorqueConverter />);
        const toInput = getByLabelText('To') as HTMLInputElement;
        expect(toInput.value).toBe('73.7561');
    });
    
    it('converts in·lbf to N·m', async () => {
        await render(<TorqueConverter />);
        const fromInput = getByLabelText('From');
        const toInput = getByLabelText('To') as HTMLInputElement;
        const selects = document.querySelectorAll('select');
        const fromSelect = selects[0];
        const toSelect = selects[1];
        
        fireEvent(fromSelect, 'change', { target: { value: 'in_lbf' } });
        fireEvent(toSelect, 'change', { target: { value: 'nm' } });
        fireEvent(fromInput, 'change', { target: { value: '8.85075' } });
        
        expect(toInput.value).toBe('1.00000');
    });
});
