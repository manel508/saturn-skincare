import React from 'react';

const LogoFull = ({ className = "" }) => {
    return (
        <svg
            width="400"
            height="320"
            viewBox="0 0 400 320"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            className={className}
        >
            {/* Sigil */}
            <g transform="translate(80,20)">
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
                <line
                    x1="120"
                    y1="40"
                    x2="120"
                    y2="200"
                    stroke="#D6D3E0"
                    strokeWidth="1"
                    opacity="0.8"
                />
                <circle
                    cx="120"
                    cy="120"
                    r="18"
                    fill="#D6D3E0"
                />
            </g>

            {/* Wordmark */}
            <text
                x="200"
                y="280"
                textAnchor="middle"
                fill="#D6D3E0"
                fontSize="28"
                letterSpacing="0.4em"
                fontFamily="Playfair Display, serif"
            >
                SATURN
            </text>
        </svg>
    );
};

export default LogoFull;
