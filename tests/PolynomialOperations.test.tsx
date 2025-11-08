import React from 'react';
import { PolynomialOperations } from '../components/calculators/algebra/PolynomialOperations';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runPolynomialOperationsTests = () => describe('PolynomialOperations', () => {
    
    it('adds two polynomials', async () => {
        await render(<PolynomialOperations />);
        fireEvent(getByLabelText('Polynomial A'), 'change', { target: { value: '1, 2, 3' } }); // x^2 + 2x + 3
        fireEvent(getByLabelText('Polynomial B'), 'change', { target: { value: '4, 5' } });    // 4x + 5
        fireEvent(getByText('add'), 'click');
        // (x^2+2x+3) + (4x+5) = x^2 + 6x + 8
        expect(getByText(/x\^2 \+ 6x \+ 8/)).not.toBeNull();
    });

    it('subtracts two polynomials', async () => {
        await render(<PolynomialOperations />);
        fireEvent(getByLabelText('Polynomial A'), 'change', { target: { value: '1, 2, 3' } }); // x^2 + 2x + 3
        fireEvent(getByLabelText('Polynomial B'), 'change', { target: { value: '4, 5' } });    // 4x + 5
        fireEvent(getByText('subtract'), 'click');
        // (x^2+2x+3) - (4x+5) = x^2 - 2x - 2
        expect(getByText(/x\^2 - 2x - 2/)).not.toBeNull();
    });
    
    it('multiplies two polynomials', async () => {
        await render(<PolynomialOperations />);
        fireEvent(getByLabelText('Polynomial A'), 'change', { target: { value: '1, 1' } }); // x + 1
        fireEvent(getByLabelText('Polynomial B'), 'change', { target: { value: '1, -1' } });   // x - 1
        fireEvent(getByText('multiply'), 'click');
        // (x+1)(x-1) = x^2 - 1
        expect(getByText(/x\^2 - 1/)).not.toBeNull();
    });
});
