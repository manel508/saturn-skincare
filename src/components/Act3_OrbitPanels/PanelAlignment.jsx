import React from 'react';

const PanelAlignment = () => {
    return (
        <section className="w-screen h-screen flex relative items-center justify-center border-r border-border-main">
            <div className="absolute top-10 right-10 flex items-center gap-2 opacity-20">
                <span className="h-2 w-2 border border-text-main rounded-full"></span>
                <span className="h-2 w-2 border border-text-main rounded-full"></span>
                <span className="h-2 w-2 bg-text-main rounded-full"></span>
                <span className="h-2 w-2 border border-text-main rounded-full"></span>
            </div>

            <div className="grid grid-cols-12 w-full max-w-7xl px-8 h-full items-center">

                <div className="col-span-12 md:col-span-5 flex flex-col justify-center text-center md:text-right md:-mr-12 z-10 py-12 md:py-0 order-2 md:order-1">
                    <span className="text-[10px] md:text-xs tracking-[0.5em] uppercase text-secondary mb-4">Phase III · Balance</span>
                    <h2 className="text-4xl md:text-7xl font-serif mb-6 text-text-main">The Alignment</h2>
                    <p className="text-lg md:text-2xl font-light text-secondary mb-8">Balance returns.</p>
                    <p className="text-xs md:text-base leading-relaxed text-text-muted max-w-sm md:max-w-md mx-auto md:ml-auto">
                        Actives meet intention. Texture meets time. Saturn restores equilibrium — strengthening the skin barrier and refining what remains.
                    </p>
                </div>

                <div className="col-span-12 md:col-span-6 md:col-start-7 relative h-[40vh] md:h-[60vh] flex items-center justify-center order-1 md:order-2">
                    {/* Visual Alignment - Geometry */}
                    <div className="relative w-64 h-64 md:w-80 md:h-80 border border-secondary/30 rounded-full flex items-center justify-center">
                        <div className="w-48 h-48 md:w-60 md:h-60 border border-primary/50 rounded-full"></div>
                        <div className="absolute w-[1px] h-full bg-border-main"></div>
                        <div className="absolute h-[1px] w-full bg-border-main"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PanelAlignment;
