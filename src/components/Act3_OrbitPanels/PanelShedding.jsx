import React from 'react';

const PanelShedding = () => {
    return (
        <section className="w-screen h-screen flex relative items-center justify-center border-r border-border-main">
            <div className="absolute top-10 right-10 flex items-center gap-2 opacity-20">
                <span className="h-2 w-2 bg-text-main rounded-full"></span>
                <span className="h-2 w-2 border border-text-main rounded-full"></span>
                <span className="h-2 w-2 border border-text-main rounded-full"></span>
                <span className="h-2 w-2 border border-text-main rounded-full"></span>
            </div>

            <div className="grid grid-cols-12 w-full max-w-7xl px-8">
                <div className="col-span-12 md:col-span-6 relative h-[40vh] md:h-[60vh] flex items-center justify-center">
                    {/* Visual Abstract - Fragments */}
                    <div className="relative w-48 h-48 md:w-64 md:h-64 bg-accent/20 rounded-full blur-xl"></div>
                    <div className="absolute w-36 h-36 md:w-48 md:h-48 border border-primary/50 rounded-full animate-spin-slow"></div>
                </div>

                <div className="col-span-12 md:col-span-5 md:col-start-8 flex flex-col justify-center text-left py-12 md:py-0">
                    <span className="text-[10px] md:text-xs tracking-[0.5em] uppercase text-secondary mb-4">Phase I · Release</span>
                    <h2 className="text-4xl md:text-7xl font-serif mb-6 text-text-main">The Shedding</h2>
                    <p className="text-lg md:text-2xl font-light text-secondary mb-8">Old layers loosen.</p>
                    <p className="text-xs md:text-base leading-relaxed text-text-muted max-w-sm md:max-w-md">
                        Before renewal, there is release. Saturn begins by asking you to let go — of habits, of excess, of what no longer serves your skin.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default PanelShedding;
