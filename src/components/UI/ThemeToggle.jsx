
import React, { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import Magnetic from './Magnetic';

const ThemeToggle = ({ theme, toggleTheme }) => {
    return (
        <Magnetic>
            <button
                onClick={toggleTheme}
                className="p-3 rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-text-main hover:bg-white/10 transition-all duration-300 group"
                aria-label="Toggle Theme"
            >
                <div className="relative w-5 h-5">
                    <Sun
                        className={`absolute inset-0 w-full h-full transition-all duration-500 rotate-0 scale-100 ${theme === 'dark' ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'}`}
                        color="var(--color-primary)"
                    />
                    <Moon
                        className={`absolute inset-0 w-full h-full transition-all duration-500 rotate-0 scale-100 ${theme === 'dark' ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'}`}
                        color="var(--color-text-main)"
                    />
                </div>
            </button>
        </Magnetic>
    );
};

export default ThemeToggle;
