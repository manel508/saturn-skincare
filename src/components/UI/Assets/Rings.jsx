import React from 'react';

export const RingThin = ({ className = "" }) => (
    <svg viewBox="0 0 200 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="50" rx="98" ry="40" stroke="currentColor" strokeWidth="0.5" />
    </svg>
);

export const RingDouble = ({ className = "" }) => (
    <svg viewBox="0 0 200 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="50" rx="98" ry="40" stroke="currentColor" strokeWidth="0.5" />
        <ellipse cx="100" cy="50" rx="90" ry="35" stroke="currentColor" strokeWidth="1" opacity="0.5" />
    </svg>
);

export const RingBroken = ({ className = "" }) => (
    <svg viewBox="0 0 200 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="100" cy="50" rx="98" ry="40" stroke="currentColor" strokeWidth="1" strokeDasharray="50 150" strokeLinecap="round" />
    </svg>
);
