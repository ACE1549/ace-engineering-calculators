import React from 'react';
import { Timer555Calculator } from '../components/calculators/Timer555Calculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runTimer555CalculatorTests = () => describe('Timer555Calculator', () => {
    
    it('calculates frequency, period, and duty cycle correctly', async () => {
        await render(<Timer555Calculator />);
        fireEvent(getByLabelText(/Resistance 1/), 'change', { target: { value: '10' } }); // 10k
        fireEvent(getByLabelText(/Resistance 2/), 'change', { target: { value: '47' } }); // 47k
        fireEvent(getByLabelText(/Capacitance/), 'change', { target: { value: '0.1' } }); // 0.1uF
        
        // R1=10k, R2=47k, C=0.1uF
        // Freq = 1.44 / ((10k + 2*47k) * 0.1uF) = 1.44 / (104k * 0.1e-6) = 138.46 Hz
        // Period = 1 / 138.46 = 0.0072s
        // Duty = (10k+47k) / (10k+2*47k) * 100 = 54.8%
        expect(getByText(/138.46/).textContent).toContain('138.46');
        expect(getByText(/0.0072/).textContent).toContain('0.0072');
        expect(getByText(/54.81/).textContent).toContain('54.81');
    });
});
