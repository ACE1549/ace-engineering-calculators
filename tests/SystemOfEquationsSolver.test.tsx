
import React from 'react';
import { SystemOfEquationsSolver } from '../components/calculators/algebra/SystemOfEquationsSolver';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runSystemOfEquationsSolverTests = () => describe('SystemOfEquationsSolver', () => {
    
    it('solves a 2x2 system and shows steps', async () => {
        await render(<SystemOfEquationsSolver />);
        fireEvent(getByText('2x2 System'), 'click');
        // Default is 2x+3y=8, x-y=1. -> x=2.2, y=1.2
        fireEvent(getByText('Solve'), 'click');
        expect(getByText(/x = 2.2, y = 1.2/)).not.toBeNull();
        expect(getByText('Step-by-Step Solution')).not.toBeNull();
    });

    it('solves a 3x3 system', async () => {
        await render(<SystemOfEquationsSolver />);
        fireEvent(getByText('3x3 System'), 'click');
        // Default is x+y+z=6, 2x-y+z=3, x+2y-z=2. -> x=1, y=2, z=3
        fireEvent(getByText('Solve'), 'click');
        expect(getByText(/x = 1, y = 2, z = 3/)).not.toBeNull();
    });

    it('handles a 2x2 system with no unique solution', async () => {
        await render(<SystemOfEquationsSolver />);
        fireEvent(getByText('2x2 System'), 'click');
        const inputs = document.querySelectorAll('input');
        fireEvent(inputs[0], 'change', { target: { value: '1' } });
        fireEvent(inputs[1], 'change', { target: { value: '1' } });
        fireEvent(inputs[3], 'change', { target: { value: '2' } });
        fireEvent(inputs[4], 'change', { target: { value: '2' } });
        fireEvent(getByText('Solve'), 'click');
        expect(getByText(/No unique solution exists/)).not.toBeNull();
    });
});
