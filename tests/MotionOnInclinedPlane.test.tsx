import React from 'react';
import { MotionOnInclinedPlane } from '../components/calculators/physics/MotionOnInclinedPlane';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runMotionOnInclinedPlaneTests = () => describe('MotionOnInclinedPlane', () => {
    
    it('calculates forces and acceleration correctly', async () => {
        await render(<MotionOnInclinedPlane />);
        fireEvent(getByLabelText(/Mass/), 'change', { target: { value: '10' } });
        fireEvent(getByLabelText(/Angle/), 'change', { target: { value: '30' } });
        fireEvent(getByLabelText(/Friction/), 'change', { target: { value: '0.1' } });
        
        // Fg = 10 * 9.81 = 98.1
        // Fn = 98.1 * cos(30) = 84.957
        // Ff = 0.1 * 84.957 = 8.4957
        // Fp = 98.1 * sin(30) = 49.05
        // Fnet = 49.05 - 8.4957 = 40.5543
        // a = 40.5543 / 10 = 4.05543
        expect(getByText(/Gravitational Force/).nextElementSibling?.textContent).toContain('98.100');
        expect(getByText(/Parallel Force/).nextElementSibling?.textContent).toContain('49.050');
        expect(getByText(/Normal Force/).nextElementSibling?.textContent).toContain('84.957');
        expect(getByText(/Frictional Force/).nextElementSibling?.textContent).toContain('8.496');
        expect(getByText(/Net Force/).nextElementSibling?.textContent).toContain('40.554');
        expect(getByText(/Acceleration/).nextElementSibling?.textContent).toContain('4.055');
    });
});
