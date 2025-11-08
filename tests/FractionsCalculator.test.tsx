import React from 'react';
import { FractionsCalculator } from '../components/calculators/FractionsCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runFractionsCalculatorTests = () => describe('FractionsCalculator', () => {
    
    const setFractions = (n1: string, d1: string, n2: string, d2: string) => {
        fireEvent(getByLabelText('Fraction A numerator'), 'change', { target: { value: n1 } });
        fireEvent(getByLabelText('Fraction A denominator'), 'change', { target: { value: d1 } });
        fireEvent(getByLabelText('Fraction B numerator'), 'change', { target: { value: n2 } });
        fireEvent(getByLabelText('Fraction B denominator'), 'change', { target: { value: d2 } });
    };

    it('adds fractions and simplifies', async () => {
        await render(<FractionsCalculator />);
        setFractions('1', '4', '1', '4');
        fireEvent(getByText('Add (+)'), 'click');
        // 1/4 + 1/4 = 2/4 = 1/2
        expect(getByText(/1 \/ 2 ≈ 0.5000/)).not.toBeNull();
    });

    it('subtracts fractions', async () => {
        await render(<FractionsCalculator />);
        setFractions('1', '2', '1', '3');
        fireEvent(getByText('Subtract (-)'), 'click');
        // 1/2 - 1/3 = 1/6
        expect(getByText(/1 \/ 6 ≈ 0.1667/)).not.toBeNull();
    });

    it('multiplies fractions', async () => {
        await render(<FractionsCalculator />);
        setFractions('2', '3', '3', '4');
        fireEvent(getByText('Multiply (×)'), 'click');
        // 2/3 * 3/4 = 6/12 = 1/2
        expect(getByText(/1 \/ 2 ≈ 0.5000/)).not.toBeNull();
    });

    it('divides fractions', async () => {
        await render(<FractionsCalculator />);
        setFractions('1', '2', '3', '4');
        fireEvent(getByText('Divide (÷)'), 'click');
        // (1/2) / (3/4) = 1/2 * 4/3 = 4/6 = 2/3
        expect(getByText(/2 \/ 3 ≈ 0.6667/)).not.toBeNull();
    });
});
