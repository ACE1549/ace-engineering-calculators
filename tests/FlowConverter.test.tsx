
import React from 'react';
import { FlowConverter } from '../components/converters/FlowConverter';
import { it, describe, expect, render, fireEvent, getByLabelText } from './test-utils';

export const runFlowConverterTests = () => describe('FlowConverter', () => {
    it('converts m³/s to L/s correctly', async () => {
        await render(<FlowConverter />);
        const toInput = getByLabelText('To') as HTMLInputElement;
        expect(toInput.value).toBe('1000.00');
    });
    
    it('converts gal/min to m³/s', async () => {
        await render(<FlowConverter />);
        const fromInput = getByLabelText('From');
        const toInput = getByLabelText('To') as HTMLInputElement;
        const selects = document.querySelectorAll('select');
        const fromSelect = selects[0];
        const toSelect = selects[1];
        
        fireEvent(fromSelect, 'change', { target: { value: 'gal_min' } });
        fireEvent(toSelect, 'change', { target: { value: 'm3_s' } });
        fireEvent(fromInput, 'change', { target: { value: '15850.3' } });
        
        expect(toInput.value).toBe('1.00000');
    });
});
