import React, { useEffect, useRef, useState } from 'react';

const AudioEngine = ({ isEnabled }) => {
    const audioRef = useRef(null);
    const [hasInteracted, setHasInteracted] = useState(false);

    useEffect(() => {
        const handleInteraction = () => {
            setHasInteracted(true);
            window.removeEventListener('click', handleInteraction);
            window.removeEventListener('scroll', handleInteraction);
        };

        window.addEventListener('click', handleInteraction);
        window.addEventListener('scroll', handleInteraction);

        return () => {
            window.removeEventListener('click', handleInteraction);
            window.removeEventListener('scroll', handleInteraction);
        };
    }, []);

    useEffect(() => {
        let fadeInterval;
        if (!audioRef.current) return;

        if (isEnabled && hasInteracted) {
            audioRef.current.play().catch(err => console.log("Audio play blocked:", err));
            // Fade in
            audioRef.current.volume = 0;
            fadeInterval = setInterval(() => {
                if (audioRef.current && audioRef.current.volume < 0.2) {
                    audioRef.current.volume = Math.min(0.2, audioRef.current.volume + 0.01);
                } else {
                    clearInterval(fadeInterval);
                }
            }, 100);
        } else {
            // Fade out
            fadeInterval = setInterval(() => {
                if (audioRef.current && audioRef.current.volume > 0.01) {
                    audioRef.current.volume = Math.max(0, audioRef.current.volume - 0.01);
                } else {
                    if (audioRef.current) audioRef.current.pause();
                    clearInterval(fadeInterval);
                }
            }, 50);
        }

        return () => clearInterval(fadeInterval);
    }, [isEnabled, hasInteracted]);

    return (
        <audio
            ref={audioRef}
            loop
            src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-17.mp3" // Placeholder: Replace with cinematic ambient pad
        />
    );
};

export default AudioEngine;
