import React from 'react';
import { KinematicEquations } from '../components/calculators/physics/KinematicEquations';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runKinematicEquationsTests = () => describe('KinematicEquations', () => {
    
    const fillInputs = (inputs: any) => {
        if (inputs.v) fireEvent(getByLabelText(/Final Velocity/), 'change', { target: { value: inputs.v } });
        if (inputs.v0) fireEvent(getByLabelText(/Initial Velocity/), 'change', { target: { value: inputs.v0 } });
        if (inputs.a) fireEvent(getByLabelText(/Acceleration/), 'change', { target: { value: inputs.a } });
        if (inputs.t) fireEvent(getByLabelText(/Time/), 'change', { target: { value: inputs.t } });
        if (inputs.dx) fireEvent(getByLabelText(/Displacement/), 'change', { target: { value: inputs.dx } });
    };

    it('calculates final velocity (v) correctly', async () => {
        await render(<KinematicEquations />);
        const targetSelect = document.querySelector('select')!;
        fireEvent(targetSelect, 'change', { target: { value: 'v' } });
        fillInputs({ v0: '10', a: '2', t: '5'});
        fireEvent(getByText('Solve'), 'click');
        
        // v = 10 + 2*5 = 20
        expect(getByText(/Final Velocity \(v\) = 20 m\/s/)).not.toBeNull();
    });

    it('calculates displacement (Δx) correctly', async () => {
        await render(<KinematicEquations />);
        const targetSelect = document.querySelector('select')!;
        fireEvent(targetSelect, 'change', { target: { value: 'dx' } });
        fillInputs({ v0: '0', a: '9.81', t: '3'});
        fireEvent(getByText('Solve'), 'click');
        
        // dx = 0*3 + 0.5*9.81*3^2 = 44.145
        expect(getByText(/Displacement \(Δx\) = 44.145 m/)).not.toBeNull();
    });
});
