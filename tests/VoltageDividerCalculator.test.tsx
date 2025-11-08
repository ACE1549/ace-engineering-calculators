
import React from 'react';
import { VoltageDividerCalculator } from '../components/calculators/VoltageDividerCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runVoltageDividerCalculatorTests = () => describe('VoltageDividerCalculator', () => {
    it('calculates Vout correctly with same units', async () => {
        await render(<VoltageDividerCalculator />);
        // Defaults: 5V, 10k, 10k
        // Vout = 5 * (10 / (10+10)) = 2.5
        expect(getByText(/2.5000/).textContent).toContain('2.5000');
    });
    
    it('calculates Vout correctly with different units', async () => {
        await render(<VoltageDividerCalculator />);
        fireEvent(getByLabelText('Input Voltage (V_in)'), 'change', { target: { value: '12' } });
        fireEvent(getByLabelText('Resistor 1 (R₁)'), 'change', { target: { value: '1' } }); // 1kOhm default
        fireEvent(getByLabelText('Resistor 2 (R₂)'), 'change', { target: { value: '500' } });
        
        // There are two SegmentedControls. We want the second one (for R2).
        const allSegmentedControls = document.querySelectorAll('.relative.flex');
        const r2Control = allSegmentedControls[1]; // First is for R1, second for R2
        const ohmButton = Array.from(r2Control.querySelectorAll('button')).find(btn => btn.textContent === 'Ω');
        
        expect(ohmButton).not.toBeNull();
        fireEvent(ohmButton!, 'click');

        // Vout = 12 * (500 / (1000 + 500)) = 12 * (500/1500) = 4
        expect(getByText(/4.0000/).textContent).toContain('4.0000');
    });
});
