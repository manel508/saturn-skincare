import React, { useEffect, useRef } from 'react';

const StarBackground = ({ theme = 'dark' }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;

        const setCanvasSize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        setCanvasSize();

        const stars = Array.from({ length: 400 }).map(() => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            radius: Math.random() * 1.5,
            alpha: Math.random(),
            speed: Math.random() * 0.05 + 0.01 // Rotation speed factor
        }));

        let rotation = 0;

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Slow rotation of the entire field
            rotation += 0.0002;

            ctx.save();
            ctx.translate(canvas.width / 2, canvas.height / 2);
            ctx.rotate(rotation);
            ctx.translate(-canvas.width / 2, -canvas.height / 2);

            stars.forEach(star => {
                // Twinkle effect
                star.alpha += (Math.random() - 0.5) * 0.05;
                if (star.alpha < 0.1) star.alpha = 0.1;
                if (star.alpha > 1) star.alpha = 1;

                ctx.beginPath();
                ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);

                // Use different colors for light/dark mode
                if (theme === 'light') {
                    ctx.fillStyle = `rgba(107, 46, 111, ${star.alpha * 0.4})`; // Cosmic Plum with lower opacity
                } else {
                    ctx.fillStyle = `rgba(214, 211, 224, ${star.alpha})`; // Starlight Silver
                }

                ctx.fill();
            });

            ctx.restore();

            animationFrameId = window.requestAnimationFrame(animate);
        };

        animate();

        window.addEventListener('resize', setCanvasSize);

        return () => {
            window.cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', setCanvasSize);
        };
    }, [theme]); // Re-run effect when theme changes

    return <canvas ref={canvasRef} className="fixed top-0 left-0 w-full h-full pointer-events-none z-0" />;
};

export default StarBackground;
