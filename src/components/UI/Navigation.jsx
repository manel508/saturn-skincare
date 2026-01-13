import React, { useState, useEffect } from 'react';
import Magnetic from './Magnetic';
import ThemeToggle from './ThemeToggle';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Navigation = ({ theme, toggleTheme, isAudioEnabled, toggleAudio }) => {
    const navItems = ["Shop", "Ritual", "Philosophy", "Account"];
    const [activeAct, setActiveAct] = useState(0);

    const acts = [
        { id: 'arrival', label: 'Arrival' },
        { id: 'orbit', label: 'Explore' },
        { id: 'products', label: 'Collection' },
        { id: 'philosophy', label: 'Ethos' },
        { id: 'footer', label: 'Closing' }
    ];

    useEffect(() => {
        acts.forEach((act, index) => {
            ScrollTrigger.create({
                trigger: `#${act.id}`,
                start: "top center",
                end: "bottom center",
                onEnter: () => setActiveAct(index),
                onEnterBack: () => setActiveAct(index),
            });
        });

        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
        };
    }, []);

    return (
        <div className="fixed bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-[5000] flex flex-col items-center gap-3 md:gap-4 w-full px-4 md:px-0">

            {/* Act Progress Indicator */}
            <div className="flex gap-1.5 md:gap-2 items-center mb-1">
                {acts.map((_, i) => (
                    <div
                        key={i}
                        className={`h-[1px] md:h-[2px] transition-all duration-500 rounded-full ${i === activeAct ? 'w-6 md:w-8 bg-primary' : 'w-1.5 md:w-2 bg-border-main'}`}
                    ></div>
                ))}
            </div>

            <div className="flex items-center gap-2 md:gap-4">
                {/* Audio Toggle (Left) */}
                <Magnetic>
                    <button
                        onClick={toggleAudio}
                        className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-glass backdrop-blur-md border border-border-main flex items-center justify-center hover:scale-110 transition-transform active:scale-95 group"
                        title={isAudioEnabled ? "Mute Atmosphere" : "Unmute Atmosphere"}
                    >
                        <div className="flex items-end gap-[2px] h-3">
                            {[1, 2, 3, 4].map((i) => (
                                <div
                                    key={i}
                                    className={`w-[2px] bg-primary transition-all duration-300 ${isAudioEnabled ? 'animate-pulse' : 'h-1 opacity-40'}`}
                                    style={{
                                        height: isAudioEnabled ? `${(Math.sin(i + Date.now() / 1000) * 0.5 + 0.5) * 100}%` : '4px',
                                        animationDelay: `${i * 0.1}s`,
                                        animationDuration: `${0.5 + Math.random()}s`
                                    }}
                                ></div>
                            ))}
                        </div>
                    </button>
                </Magnetic>

                {/* Main Nav */}
                <nav className="px-4 md:px-6 py-2.5 md:py-3 rounded-full bg-glass backdrop-blur-md border border-border-main shadow-[0_4px_30px_rgba(0,0,0,0.1)] flex gap-4 md:gap-8 items-center transition-transform duration-300 hover:scale-[1.02]">
                    {navItems.map((item, index) => (
                        <Magnetic key={index}>
                            <button
                                className="text-[10px] md:text-xs uppercase tracking-[0.2em] md:tracking-widest text-text-muted hover:text-primary transition-all ease-out duration-300 relative group px-1 md:px-2 py-1"
                            >
                                {item}
                                <span className="absolute -bottom-1 left-1/2 w-0 h-[1px] bg-primary group-hover:w-full transition-all duration-300 -translate-x-1/2"></span>
                            </button>
                        </Magnetic>
                    ))}
                </nav>

                {/* Theme Toggle Separated but aligned */}
                <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            </div>
        </div>
    );
};

export default Navigation;
