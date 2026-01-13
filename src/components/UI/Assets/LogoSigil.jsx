import React from 'react';

const LogoSigil = ({ className = "" }) => {
    return (
        <svg
            width="240"
            height="240"
            viewBox="0 0 240 240"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            className={className}
        >
            {/* Ring (broken) */}
            <ellipse
                cx="120"
                cy="120"
                rx="90"
                ry="36"
                stroke="#D6D3E0"
                strokeWidth="1.5"
                strokeDasharray="180 40"
                strokeLinecap="round"
            />

            {/* Vertical axis (time) */}
            <line
                x1="120"
                y1="40"
                x2="120"
                y2="200"
                stroke="#D6D3E0"
                strokeWidth="1"
                opacity="0.8"
            />

            {/* Planet core */}
            <circle
                cx="120"
                cy="120"
                r="18"
                fill="#D6D3E0"
            />
        </svg>
    );
};

export default LogoSigil;
