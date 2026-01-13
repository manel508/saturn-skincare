import React from 'react';

const PanelPause = () => {
    return (
        <section className="w-screen h-screen flex relative items-center justify-center bg-card-bg backdrop-blur-md border-r border-border-main">
            <div className="absolute top-10 right-10 flex items-center gap-2 opacity-20">
                <span className="h-2 w-2 border border-text-main rounded-full"></span>
                <span className="h-2 w-2 bg-text-main rounded-full"></span>
                <span className="h-2 w-2 border border-text-main rounded-full"></span>
                <span className="h-2 w-2 border border-text-main rounded-full"></span>
            </div>

            <div className="text-center max-w-2xl px-6 py-20 md:py-0">
                <span className="text-[10px] md:text-xs tracking-[0.5em] uppercase text-secondary block mb-6">Phase II · Stillness</span>
                <h2 className="text-4xl md:text-7xl font-serif mb-6 text-text-main opacity-80">The Pause</h2>
                <p className="text-lg md:text-2xl font-light text-secondary mb-8 italic">Time holds its breath.</p>
                <p className="text-xs md:text-base leading-relaxed text-text-muted">
                    This is the space between who you were and who you are becoming. A moment of stillness where skin recalibrates, repairs, and rests.
                </p>
            </div>
        </section>
    );
};

export default PanelPause;
