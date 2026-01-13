import React from 'react';
import LogoFull from '../UI/Assets/LogoFull';

const Footer = () => {
    return (
        <footer className="relative w-full h-screen bg-bg-main flex flex-col items-center justify-center overflow-hidden">
            {/* Final Saturn Closing Ring */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[20vw] md:w-[80vmin] md:h-[20vmin] border border-saturn-violet/20 rounded-[50%] rotate-6 animate-pulse"></div>

            <div className="relative z-10 text-center space-y-8 md:space-y-12 flex flex-col items-center px-6">
                <LogoFull className="w-48 md:w-96 text-text-main opacity-80" />

                <nav className="flex flex-wrap gap-4 md:gap-8 justify-center text-[10px] md:text-xs tracking-[0.2em] md:tracking-widest uppercase text-text-muted/60">
                    <a href="#" className="hover:text-primary transition-colors">Shop</a>
                    <a href="#" className="hover:text-primary transition-colors">Ritual</a>
                    <a href="#" className="hover:text-primary transition-colors">Philosophy</a>
                    <a href="#" className="hover:text-primary transition-colors">Account</a>
                </nav>

                <p className="text-[10px] text-text-muted/40 font-mono mt-24">
                    © 2025 SATURN SKINCARE · ESTABLISHED IN ORBIT
                </p>
            </div>

            {/* Gradient Fade up */}
            <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-bg-main to-transparent"></div>
        </footer>
    );
};

export default Footer;
