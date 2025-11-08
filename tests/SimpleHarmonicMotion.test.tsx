import React from 'react';
import { SimpleHarmonicMotion } from '../components/calculators/physics/SimpleHarmonicMotion';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runSimpleHarmonicMotionTests = () => describe('SimpleHarmonicMotion', () => {
    
    it('calculates SHM properties correctly', async () => {
        await render(<SimpleHarmonicMotion />);
        fireEvent(getByLabelText(/Mass/), 'change', { target: { value: '2' } });
        fireEvent(getByLabelText(/Spring Constant/), 'change', { target: { value: '8' } });
        fireEvent(getByLabelText(/Amplitude/), 'change', { target: { value: '0.5' } });
        
        // w = sqrt(8/2) = 2
        // T = 2*pi / 2 = 3.141
        // f = 1/T = 0.318
        // vmax = 0.5 * 2 = 1
        // amax = 0.5 * 2^2 = 2
        expect(getByText(/Angular Frequency/).nextElementSibling?.textContent).toContain('2.000');
        expect(getByText(/Period/).nextElementSibling?.textContent).toContain('3.142');
        expect(getByText(/Frequency/).nextElementSibling?.textContent).toContain('0.318');
        expect(getByText(/Max Velocity/).nextElementSibling?.textContent).toContain('1.000');
        expect(getByText(/Max Acceleration/).nextElementSibling?.textContent).toContain('2.000');
    });
});
