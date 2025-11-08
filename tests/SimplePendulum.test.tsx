import React from 'react';
import { SimplePendulum } from '../components/calculators/physics/SimplePendulum';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runSimplePendulumTests = () => describe('SimplePendulum', () => {
    
    it('calculates period and frequency correctly', async () => {
        await render(<SimplePendulum />);
        fireEvent(getByLabelText(/Pendulum Length/), 'change', { target: { value: '1' } });
        fireEvent(getByLabelText(/Gravitational Acceleration/), 'change', { target: { value: '9.81' } });
        
        // T = 2*pi * sqrt(1/9.81) = 2.006
        // f = 1/T = 0.498
        expect(getByText(/Period/).nextElementSibling?.textContent).toContain('2.0061');
        expect(getByText(/Frequency/).nextElementSibling?.textContent).toContain('0.4985');
    });
});
