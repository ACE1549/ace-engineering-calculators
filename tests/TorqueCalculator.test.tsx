
import React from 'react';
import { TorqueCalculator } from '../components/calculators/TorqueCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runTorqueCalculatorTests = () => describe('TorqueCalculator', () => {
    it('calculates torque correctly with default units (N, m)', async () => {
        await render(<TorqueCalculator />);
        fireEvent(getByLabelText('Force (F)'), 'change', { target: { value: '10' } });
        fireEvent(getByLabelText('Radius (r)'), 'change', { target: { value: '2' } });
        
        // 10 N * 2 m * sin(90) = 20 Nm
        expect(getByText(/20.0000/).textContent).toContain('20.0000');
    });

    it('calculates torque with different units and angle', async () => {
        await render(<TorqueCalculator />);
        fireEvent(getByLabelText('Force (F)'), 'change', { target: { value: '10' } });
        fireEvent(getByLabelText('Radius (r)'), 'change', { target: { value: '5' } });
        fireEvent(getByLabelText(/Angle/), 'change', { target: { value: '30' } });

        // Change units using SegmentedControls
        fireEvent(getByText('lbf'), 'click');
        fireEvent(getByText('ft'), 'click');
        
        // F = 10 lbf * 4.44822 = 44.4822 N
        // r = 5 ft * 0.3048 = 1.524 m
        // angle = sin(30) = 0.5
        // Torque = 44.4822 * 1.524 * 0.5 = 33.898 Nm
        expect(getByText(/33.8984/).textContent).toContain('33.8984');
    });
});
