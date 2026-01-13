import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
    const cursorRef = useRef(null);
    const followerRef = useRef(null);

    useEffect(() => {
        const cursor = cursorRef.current;
        const follower = followerRef.current;

        // Check if device is touch-enabled
        const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        if (isTouchDevice) {
            cursor.style.display = 'none';
            follower.style.display = 'none';
            return;
        }

        const xTo = gsap.quickTo(cursor, "x", { duration: 0.1, ease: "power3" });
        const yTo = gsap.quickTo(cursor, "y", { duration: 0.1, ease: "power3" });
        const xFollowerTo = gsap.quickTo(follower, "x", { duration: 0.5, ease: "power3" });
        const yFollowerTo = gsap.quickTo(follower, "y", { duration: 0.5, ease: "power3" });

        const moveCursor = (e) => {
            xTo(e.clientX);
            yTo(e.clientY);
            xFollowerTo(e.clientX);
            yFollowerTo(e.clientY);
        };

        const handleHover = (e) => {
            const isPurple = e.target.closest('.group') || e.target.tagName === 'BUTTON';
            const isLight = !document.documentElement.classList.contains('dark');

            gsap.to(follower, {
                scale: 2.5,
                opacity: 0.4,
                backgroundColor: isPurple ? "rgba(142, 78, 198, 0.4)" : (isLight ? "rgba(124, 58, 171, 0.1)" : "rgba(255, 255, 255, 0.1)"),
                borderWidth: "0px",
                duration: 0.4,
                ease: "power2.out"
            });
            gsap.to(cursor, { scale: 0.5, opacity: 0, duration: 0.2 });
        };

        const handleLeave = () => {
            gsap.to(follower, {
                scale: 1,
                opacity: 0.6,
                backgroundColor: "transparent",
                borderWidth: "1px",
                duration: 0.4,
                ease: "power2.out"
            });
            gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.2 });
        };

        window.addEventListener('mousemove', moveCursor);

        const links = document.querySelectorAll('a, button, .group');
        links.forEach(link => {
            link.addEventListener('mouseenter', handleHover);
            link.addEventListener('mouseleave', handleLeave);
        });

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            links.forEach(link => {
                link.removeEventListener('mouseenter', handleHover);
                link.removeEventListener('mouseleave', handleLeave);
            });
        };
    }, []);

    return (
        <>
            <div ref={cursorRef} className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[10000] mix-blend-difference -translate-x-1/2 -translate-y-1/2"></div>
            <div ref={followerRef} className="fixed top-0 left-0 w-10 h-10 border border-white/40 rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-colors duration-500"></div>
        </>
    );
};


export default CustomCursor;
