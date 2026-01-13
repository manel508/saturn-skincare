import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import PanelShedding from '../Act3_OrbitPanels/PanelShedding';
import PanelPause from '../Act3_OrbitPanels/PanelPause';
import PanelAlignment from '../Act3_OrbitPanels/PanelAlignment';
import PanelReturn from '../Act3_OrbitPanels/PanelReturn';

gsap.registerPlugin(ScrollTrigger);

const OrbitCanvas = () => {
    const containerRef = useRef(null);
    const panelsContainerRef = useRef(null);
    const bgStarsRef = useRef(null);
    const bgDustRef = useRef(null);

    useGSAP(() => {
        // Media Query for Mobile (disable horizontal scroll below 768px)
        const isMobile = window.matchMedia("(max-width: 768px)").matches;

        if (isMobile) return; // Skip GSAP setup on mobile, let it stack naturally via CSS

        const panels = panelsContainerRef.current;

        const scrollTween = gsap.to(panels, {
            xPercent: -75, // Move 3 panels width to the left (total 4 panels)
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                pin: true,
                scrub: 1,
                snap: 1 / 3,
                end: () => "+=" + containerRef.current.offsetWidth * 3, // Scroll duration based on width
            }
        });

        // Parallax Effects linked to the same scroll
        gsap.to(bgStarsRef.current, {
            xPercent: -10, // Move slower than foreground
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: () => "+=" + containerRef.current.offsetWidth * 3,
                scrub: 1,
            }
        });

        gsap.to(bgDustRef.current, {
            xPercent: -30, // Move slightly faster than stars
            ease: "none",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top top",
                end: () => "+=" + containerRef.current.offsetWidth * 3,
                scrub: 1,
            }
        });


    }, { scope: containerRef });

    return (
        <div ref={containerRef} className="relative h-auto md:h-screen overflow-hidden bg-bg-main">
            {/* Parallax Background Layers */}
            <div ref={bgStarsRef} className="absolute top-0 left-0 w-[120vw] h-full pointer-events-none z-0 hidden md:block">
                <div className="w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
            </div>

            <div ref={bgDustRef} className="absolute top-1/4 left-0 w-[150vw] h-1/2 bg-gradient-to-r from-transparent via-primary/5 to-transparent blur-3xl opacity-30 pointer-events-none z-0 hidden md:block"></div>

            {/* Transition cue */}
            <div className="absolute top-10 left-10 z-20 text-xs tracking-[0.3em] uppercase opacity-50 hidden md:block">
                Orbit Phase
            </div>

            <div ref={panelsContainerRef} className="flex flex-col md:flex-row w-full md:w-[400vw] h-auto md:h-full z-10 relative">
                <PanelShedding />
                <PanelPause />
                <PanelAlignment />
                <PanelReturn />
            </div>
        </div>
    );
};

export default OrbitCanvas;
