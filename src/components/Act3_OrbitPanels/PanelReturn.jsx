import React from 'react';

const PanelReturn = () => {
    return (
        <section className="w-screen h-screen flex relative items-center justify-center">
            <div className="absolute top-10 right-10 flex items-center gap-2 opacity-20">
                <span className="h-2 w-2 border border-text-main rounded-full"></span>
                <span className="h-2 w-2 border border-text-main rounded-full"></span>
                <span className="h-2 w-2 border border-text-main rounded-full"></span>
                <span className="h-2 w-2 bg-text-main rounded-full"></span>
            </div>

            <div className="flex flex-col items-center justify-center text-center z-10 max-w-4xl mx-auto px-6">

                {/* Full Saturn Visual */}
                <div className="relative w-32 h-32 md:w-40 md:h-40 mb-12 bg-gradient-to-tr from-primary to-secondary rounded-full shadow-[0_0_60px_rgba(227,166,216,0.5)]"></div>

                <span className="text-[10px] md:text-xs tracking-[0.5em] uppercase text-secondary mb-4">Phase IV · Becoming</span>
                <h2 className="text-5xl md:text-8xl font-serif mb-6 text-text-main">The Return</h2>
                <p className="text-xl md:text-3xl font-light text-secondary mb-10">You arrive renewed.</p>

                <p className="text-xs md:text-base leading-relaxed text-text-muted max-w-sm md:max-w-lg mb-12">
                    Not transformed — refined. Saturn completes its orbit, leaving skin resilient, balanced, and quietly luminous.
                </p>

                <button className="px-10 py-4 border border-text-main/30 text-text-main hover:bg-text-main hover:text-bg-main transition-all duration-500 tracking-widest uppercase text-xs">
                    Begin your ritual
                </button>
            </div>
        </section>
    );
};

export default PanelReturn;
