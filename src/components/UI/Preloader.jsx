import React, { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import LogoSigil from './Assets/LogoSigil';

const Preloader = ({ onComplete }) => {
    const containerRef = useRef(null);
    const logoRef = useRef(null);

    useGSAP(() => {
        const tl = gsap.timeline({
            onComplete: () => {
                if (onComplete) onComplete();
                // Fade out container
                gsap.to(containerRef.current, {
                    opacity: 0,
                    pointerEvents: 'none',
                    duration: 1,
                    ease: "power2.inOut"
                });
            }
        });

        // Initial set
        gsap.set(containerRef.current, { opacity: 1 });

        // Stroke Animation (mimicked with clip path or simple fade/scale for SVG components without paths setup for drawing)
        // Since LogoSigil is custom, we'll animate opacity and scale/rotation for a "forming" effect

        tl.fromTo(logoRef.current,
            { opacity: 0, scale: 0.8, rotate: -45 },
            { opacity: 1, scale: 1, rotate: 0, duration: 2, ease: "power4.out" }
        )
            .to(logoRef.current, {
                scale: 1.1,
                opacity: 0,
                duration: 1,
                ease: "power2.in",
                delay: 0.5
            });

    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="fixed inset-0 z-[10000] bg-bg-main flex items-center justify-center pointer-events-auto">
            <div ref={logoRef}>
                <LogoSigil className="w-24 h-24 text-text-main" />
            </div>
        </div>
    );
};

export default Preloader;
