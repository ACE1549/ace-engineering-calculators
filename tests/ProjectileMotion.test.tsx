import React from 'react';
import { ProjectileMotion } from '../components/calculators/physics/ProjectileMotion';
import { it, describe, expect, render, fireEvent, getByLabelText, getByText } from './test-utils';

export const runProjectileMotionTests = () => describe('ProjectileMotion', () => {
    
    it('calculates projectile metrics correctly', async () => {
        await render(<ProjectileMotion />);
        fireEvent(getByLabelText(/Initial Velocity/), 'change', { target: { value: '50' } });
        fireEvent(getByLabelText(/Launch Angle/), 'change', { target: { value: '30' } });
        
        // v0y = 50 * sin(30) = 25
        // timeToPeak = 25 / 9.81 = 2.548
        // totalTime = 5.096
        // maxHeight = 25^2 / (2*9.81) = 31.855
        // v0x = 50 * cos(30) = 43.301
        // range = 43.301 * 5.096 = 220.66
        expect(getByText(/Time to Peak/).nextElementSibling?.textContent).toContain('2.548');
        expect(getByText(/Total Flight Time/).nextElementSibling?.textContent).toContain('5.097');
        expect(getByText(/Maximum Height/).nextElementSibling?.textContent).toContain('31.855');
        expect(getByText(/Range/).nextElementSibling?.textContent).toContain('220.662');
    });
});
