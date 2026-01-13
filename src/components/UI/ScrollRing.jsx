import React, { useEffect, useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ScrollRing = () => {
    const circleRef = useRef(null);

    useEffect(() => {
        const circle = circleRef.current;
        const radius = circle.r.baseVal.value;
        const circumference = radius * 2 * Math.PI;

        circle.style.strokeDasharray = `${circumference} ${circumference}`;
        circle.style.strokeDashoffset = circumference;

        ScrollTrigger.create({
            start: 'top top',
            end: 'bottom bottom',
            onUpdate: (self) => {
                const offset = circumference - self.progress * circumference;
                circle.style.strokeDashoffset = offset;
            }
        });
    }, []);

    return (
        <div className="fixed bottom-8 right-8 z-[5000] w-12 h-12 flex items-center justify-center mix-blend-difference">
            <svg
                width="100%"
                height="100%"
                viewBox="0 0 100 100"
                className="transform -rotate-90"
            >
                {/* Background Ring */}
                <circle
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    stroke="#ffffff"
                    strokeWidth="2"
                    opacity="0.2"
                />
                {/* Progress Ring */}
                <circle
                    ref={circleRef}
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    stroke="#ffffff"
                    strokeWidth="2"
                    className="transition-[stroke-dashoffset] duration-300 ease-linear"
                />
            </svg>
        </div>
    );
};

export default ScrollRing;
