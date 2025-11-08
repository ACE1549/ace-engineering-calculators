import React from 'react';
import { PowerTransmissionCalculator } from '../components/calculators/PowerTransmissionCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runPowerTransmissionCalculatorTests = () => describe('PowerTransmissionCalculator', () => {
    
    it('calculates Power correctly', async () => {
        await render(<PowerTransmissionCalculator />);
        fireEvent(getByLabelText(/Rotational Speed/), 'change', { target: { value: '1000' } });
        fireEvent(getByLabelText(/Torque/), 'change', { target: { value: '10' } });
        
        // P = (2 * pi * 1000 * 10) / 60 = 1047.19755...
        expect(getByText(/1047.1976/).textContent).toContain('1047.1976');
        expect(getByText(/Watts/).textContent).toContain('Watts');
    });

    it('calculates Rotational Speed correctly', async () => {
        await render(<PowerTransmissionCalculator />);
        const targetSelect = document.querySelector('select')!;
        fireEvent(targetSelect, 'change', { target: { value: 'N' } });

        fireEvent(getByLabelText(/Power/), 'change', { target: { value: '1047.1976' } });
        fireEvent(getByLabelText(/Torque/), 'change', { target: { value: '10' } });

        // N = (1047.1976 * 60) / (2 * pi * 10) = 1000.00...
        expect(getByText(/1000.0000/).textContent).toContain('1000.0000');
        expect(getByText(/RPM/).textContent).toContain('RPM');
    });
    
    it('calculates Torque correctly', async () => {
        await render(<PowerTransmissionCalculator />);
        const targetSelect = document.querySelector('select')!;
        fireEvent(targetSelect, 'change', { target: { value: 'T' } });

        fireEvent(getByLabelText(/Power/), 'change', { target: { value: '1047.1976' } });
        fireEvent(getByLabelText(/Rotational Speed/), 'change', { target: { value: '1000' } });

        // T = (1047.1976 * 60) / (2 * pi * 1000) = 10.00...
        expect(getByText(/10.0000/).textContent).toContain('10.0000');
        expect(getByText(/N·m/).textContent).toContain('N·m');
    });
});
