import React from 'react';
import { RetirementCalculator } from '../components/calculators/RetirementCalculator';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText, queryByText } from './test-utils';

export const runRetirementCalculatorTests = () => describe('RetirementCalculator', () => {

    const fillInputs = (inputs: { [key: string]: string }) => {
        if (inputs.currentAge) fireEvent(getByLabelText('Current Age'), 'change', { target: { value: inputs.currentAge } });
        if (inputs.retirementAge) fireEvent(getByLabelText('Retirement Age'), 'change', { target: { value: inputs.retirementAge } });
        if (inputs.currentSavings) fireEvent(getByLabelText('Current Savings'), 'change', { target: { value: inputs.currentSavings } });
        if (inputs.monthlyContribution) fireEvent(getByLabelText('Monthly Contribution'), 'change', { target: { value: inputs.monthlyContribution } });
        if (inputs.preRetirementReturn) fireEvent(getByLabelText(/Pre-Retire/), 'change', { target: { value: inputs.preRetirementReturn } });
        if (inputs.postRetirementReturn) fireEvent(getByLabelText(/Post-Retire/), 'change', { target: { value: inputs.postRetirementReturn } });
        if (inputs.monthlyIncome) fireEvent(getByLabelText('Desired Monthly Income'), 'change', { target: { value: inputs.monthlyIncome } });
        if (inputs.lifeExpectancy) fireEvent(getByLabelText('Life Expectancy'), 'change', { target: { value: inputs.lifeExpectancy } });
    };

    it('calculates a retirement surplus correctly', async () => {
        await render(<RetirementCalculator />);
        fillInputs({
            currentAge: '30',
            retirementAge: '65',
            currentSavings: '100000',
            monthlyContribution: '1000',
            preRetirementReturn: '7',
            postRetirementReturn: '4',
            monthlyIncome: '4000',
            lifeExpectancy: '90'
        });

        // Surplus is expected
        const result = getByText(/Surplus/);
        expect(result).not.toBeNull();
        
        const surplusValue = getByText(/\$ 1,029,833.05/); // Approximate value, can be fine-tuned
        expect(surplusValue).not.toBeNull();
        expect(surplusValue.className).toContain('text-green-400');
    });

    it('calculates a retirement shortfall correctly', async () => {
        await render(<RetirementCalculator />);
        fillInputs({
            currentAge: '40',
            retirementAge: '67',
            currentSavings: '25000',
            monthlyContribution: '300',
            preRetirementReturn: '6',
            postRetirementReturn: '3',
            monthlyIncome: '5000',
            lifeExpectancy: '95'
        });

        const result = getByText(/Shortfall/);
        expect(result).not.toBeNull();

        const shortfallValue = getByText(/-1,010,037.96/); // Finds the value regardless of the dollar sign
        expect(shortfallValue).not.toBeNull();
        expect(shortfallValue.className).toContain('text-red-400');
    });

    it('shows an error if retirement age is less than current age', async () => {
        await render(<RetirementCalculator />);
        fillInputs({
            currentAge: '50',
            retirementAge: '45'
        });

        const error = getByText('Must be greater than current age.');
        expect(error).not.toBeNull();
        expect(queryByText(/Surplus/)).toBeNull(); // No result should be displayed
    });

    it('shows an error if life expectancy is less than retirement age', async () => {
        await render(<RetirementCalculator />);
        fillInputs({
            retirementAge: '70',
            lifeExpectancy: '68'
        });

        const error = getByText('Must be greater than retirement age.');
        expect(error).not.toBeNull();
    });
});