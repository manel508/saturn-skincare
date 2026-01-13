import React, { useRef, Suspense } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Canvas } from '@react-three/fiber';
import { ScrollControls, Scroll, Float, ContactShadows } from '@react-three/drei';
import SaturnModel from './SaturnModel';
import StarDust from '../UI/StarDust';

gsap.registerPlugin(ScrollTrigger);

const Arrival = ({ theme }) => {
    const containerRef = useRef(null);
    const textRef = useRef(null);
    const canvasContainerRef = useRef(null);

    useGSAP(() => {
        // Initial State
        gsap.set(textRef.current, { opacity: 0, y: 50 });
        gsap.set(canvasContainerRef.current, { scale: 0.8, opacity: 0 });

        const introTl = gsap.timeline();

        // Intro Animation
        introTl.fromTo(canvasContainerRef.current,
            { y: 100, opacity: 0, scale: 0.8 },
            { y: 0, opacity: 1, scale: 1, duration: 2, ease: "power4.out" }
        )
            .to(textRef.current, { opacity: 1, y: 0, duration: 1.5, ease: "power2.out" }, "-=1");

        // We moved scroll animation to SaturnModel.jsx using useScroll for better smoothness
    }, { scope: containerRef });

    return (
        <section ref={containerRef} className="relative h-screen w-full flex flex-col items-center justify-center  z-20">

            {/* 3D Scene Container */}
            <div ref={canvasContainerRef} className="absolute inset-0 w-full h-full z-0 pointer-events-none">
                <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
                    <Suspense fallback={null}>
                        <ScrollControls pages={2} damping={0.2}>
                            <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
                                <SaturnModel />
                            </Float>
                            <StarDust count={3000} theme={theme} />
                            <ContactShadows opacity={0.4} scale={10} blur={2.4} far={4.5} />
                        </ScrollControls>
                    </Suspense>
                </Canvas>
            </div>

            {/* Text Content */}
            <div ref={textRef} className="relative z-10 text-center select-none pointer-events-none px-4">
                <h1 className="text-6xl md:text-8xl lg:text-[12rem] font-serif text-text-main tracking-widest uppercase leading-tight">
                    Saturn
                </h1>
                <div className="flex items-center justify-center gap-3 md:gap-4 mt-2">
                    <div className="h-[1px] w-8 md:w-12 bg-text-muted/20"></div>
                    <p className="text-[10px] md:text-sm font-light tracking-[0.6em] md:tracking-[0.8em] text-text-muted uppercase">
                        Return to yourself
                    </p>
                    <div className="h-[1px] w-8 md:w-12 bg-text-muted/20"></div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-20">
                <span className="text-[10px] uppercase tracking-[0.4em] text-text-main">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-text-main to-transparent"></div>
            </div>
        </section>
    );
};

export default Arrival;

