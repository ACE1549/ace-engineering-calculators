
import React from 'react';
import { EquationSolver } from '../components/calculators/algebra/EquationSolver';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runEquationSolverTests = () => describe('QuadraticEquationSolver', () => {
    
    it('solves a quadratic with two real roots', async () => {
        await render(<EquationSolver />);
        fireEvent(document.querySelector('input[name="a"]')!, 'change', { target: { value: '1' } });
        fireEvent(document.querySelector('input[name="b"]')!, 'change', { target: { value: '-3' } });
        fireEvent(document.querySelector('input[name="c"]')!, 'change', { target: { value: '2' } });
        fireEvent(getByText('Solve'), 'click');
        // x^2-3x+2=0 -> (x-1)(x-2)=0 -> x=1, x=2
        expect(getByText(/Two real roots: x₁ = 2, x₂ = 1/)).not.toBeNull();
        expect(getByText('Step-by-Step Solution')).not.toBeNull();
    });

    it('solves a quadratic with complex roots', async () => {
        await render(<EquationSolver />);
        fireEvent(document.querySelector('input[name="a"]')!, 'change', { target: { value: '1' } });
        fireEvent(document.querySelector('input[name="b"]')!, 'change', { target: { value: '2' } });
        fireEvent(document.querySelector('input[name="c"]')!, 'change', { target: { value: '5' } });
        fireEvent(getByText('Solve'), 'click');
        // b^2-4ac = 4-20 = -16. x = (-2 ± sqrt(-16))/2 = -1 ± 2i
        expect(getByText(/x₁ = -1 \+ 2i/)).not.toBeNull();
        expect(getByText('Step-by-Step Solution')).not.toBeNull();
    });

     it('handles a=0 error case', async () => {
        await render(<EquationSolver />);
        fireEvent(document.querySelector('input[name="a"]')!, 'change', { target: { value: '0' } });
        fireEvent(getByText('Solve'), 'click');
        expect(getByText(/Invalid quadratic equation \(a cannot be 0\)/)).not.toBeNull();
    });
});
