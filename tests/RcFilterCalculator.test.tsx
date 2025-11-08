
import React from 'react';
import { RcFilterCalculator } from '../components/calculators/RcFilterCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runRcFilterCalculatorTests = () => describe('RcFilterCalculator', () => {
    it('calculates cutoff frequency correctly with default units', async () => {
        await render(<RcFilterCalculator />);
        // Defaults: R=10k, C=0.1uF
        // f = 1 / (2 * pi * 10e3 * 0.1e-6) = 159.15 Hz
        const result = getByText(/159.1549/);
        expect(result.textContent).toContain('159.1549');
        expect(getByText('Hz')).not.toBeNull();
    });

    it('calculates and formats frequency in kHz', async () => {
        await render(<RcFilterCalculator />);
        fireEvent(getByLabelText('Resistance (R)'), 'change', { target: { value: '1' } }); // 1kOhm
        fireEvent(getByLabelText('Capacitance (C)'), 'change', { target: { value: '10' } });

        const allSegmentedControls = document.querySelectorAll('.relative.flex');
        const cControl = allSegmentedControls[1];
        const nFButton = Array.from(cControl.querySelectorAll('button')).find(btn => btn.textContent === 'nF');
        expect(nFButton).not.toBeNull();
        fireEvent(nFButton!, 'click');
        
        // f = 1 / (2 * pi * 1e3 * 10e-9) = 15915.49 Hz = 15.915 kHz
        const result = getByText(/15.9155/);
        expect(result.textContent).toContain('15.9155');
        expect(getByText('kHz')).not.toBeNull();
    });
});
