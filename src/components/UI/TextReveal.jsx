import React, { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TextReveal = ({ children, className = "", delay = 0 }) => {
    const textRef = useRef(null);

    // Simple word splitter
    const words = typeof children === 'string' ? children.split(' ') : [children];

    useGSAP(() => {
        const wordElements = textRef.current.querySelectorAll('.word');

        gsap.fromTo(wordElements,
            {
                y: 50,
                opacity: 0,
                rotateX: -45
            },
            {
                y: 0,
                opacity: 1,
                rotateX: 0,
                duration: 1.2,
                stagger: 0.05,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: textRef.current,
                    start: "top 85%", // Trigger when top of element hits 85% of viewport height
                    toggleActions: "play none none reverse"
                },
                delay: delay
            }
        );
    }, { scope: textRef });

    return (
        <span ref={textRef} className={`inline-block overflow-hidden ${className}`}>
            {words.map((word, i) => (
                <span key={i} className="word inline-block origin-top-left mr-[0.25em] will-change-transform">
                    {word}
                </span>
            ))}
        </span>
    );
};

export default TextReveal;
