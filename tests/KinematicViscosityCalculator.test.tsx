
import React from 'react';
import { KinematicViscosityCalculator } from '../components/calculators/KinematicViscosityCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runKinematicViscosityCalculatorTests = () => describe('KinematicViscosityCalculator', () => {
    it('calculates viscosity correctly', async () => {
        await render(<KinematicViscosityCalculator />);
        const inputT = getByLabelText(/Efflux Time/);
        const inputC = getByLabelText(/Viscometer Constant/);
        
        fireEvent(inputT, 'change', { target: { value: '200' } });
        fireEvent(inputC, 'change', { target: { value: '0.1' } });

        // 200 * 0.1 = 20
        const result = getByText(/20.0000/);
        expect(result.textContent).toContain('20.0000');
    });
});
