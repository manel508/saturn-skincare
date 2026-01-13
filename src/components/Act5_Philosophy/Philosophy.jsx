import React from 'react';
import TextReveal from '../UI/TextReveal';

const Philosophy = () => {
    const slogans = [
        "TIMELINES AS EVOLUTION",
        "STRENGTH IN SILENCE",
        "THE RADIANCE OF RETURN",
        "COSMIC BOTANICALS",
        "FORMULATED FOR THE VOID",
        "HONORING THE RHYTHM",
        "STRENGTH IN SILENCE"
    ];

    return (
        <section className="relative w-full py-64 bg-bg-main overflow-hidden border-t border-border-main">
            {/* Background Texture/Atmosphere */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-accent/5 to-transparent pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-8 relative z-10">
                {/* Large Decorative Typography */}
                <div className="absolute -top-10 -left-10 text-[25vw] md:text-[20vw] font-serif opacity-[0.03] pointer-events-none select-none text-text-main leading-none">
                    Eidos
                </div>

                {/* Section Header */}
                <div className="flex flex-col md:flex-row items-baseline gap-4 md:gap-8 mb-24 md:mb-40">
                    <span className="text-[10px] tracking-[0.8em] md:tracking-[1em] uppercase text-text-muted translate-y-[-2px]">
                        Act V / Philosophy
                    </span>
                    <h2 className="text-5xl md:text-8xl lg:text-[10rem] font-serif text-text-main max-w-5xl leading-[0.9] md:leading-[0.85] tracking-tighter">
                        <TextReveal width="100%">The Wisdom <br /> <span className="italic pl-6 md:pl-48 text-secondary">of Return</span></TextReveal>
                    </h2>
                </div>

                {/* Editorial Row 1: Asymmetric Layout */}
                <div className="grid grid-cols-12 gap-8 items-start mb-32 md:mb-64">
                    <div className="col-span-12 md:col-span-5 space-y-8 md:space-y-12 md:pt-24 order-2 md:order-1">
                        <div className="text-lg md:text-3xl text-text-muted leading-relaxed font-light font-serif">
                            <TextReveal>
                                We believe that skincare is not about fixing flaws, but honoring the cycles of time. Just as Saturn returns to its natal position, bringing maturity and wisdom, your skin has its own rhythm of renewal.
                            </TextReveal>
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="h-[1px] w-20 bg-primary"></div>
                            <span className="text-[10px] uppercase tracking-[0.4em] text-text-muted italic">Cyclical Evolution</span>
                        </div>
                    </div>

                    <div className="col-span-12 md:col-span-6 md:col-start-7 relative order-1 md:order-2 mb-16 md:mb-0">
                        <div className="aspect-[4/6] bg-card-bg border border-border-main p-3 transform rotate-2 hover:rotate-0 transition-transform duration-1000 group">
                            <div className="w-full h-full bg-[url('/assets/philosophy_1.png')] bg-cover bg-center grayscale dark:brightness-50 group-hover:grayscale-0 group-hover:dark:brightness-100 transition-all duration-1000"></div>
                            {/* Overlay Label */}
                            <div className="absolute -bottom-6 -left-6 bg-bg-main p-8 border border-border-main shadow-2xl">
                                <span className="text-xs font-mono tracking-tighter text-secondary">01 / PERSPECTIVE</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Editorial Row 2: Overlapping Elements */}
                <div className="grid grid-cols-12 gap-8 items-center pt-20">
                    <div className="col-span-12 md:col-span-8 relative order-2 md:order-1">
                        <div className="aspect-[16/10] bg-card-bg border border-border-main p-3 transform -rotate-1 hover:rotate-0 transition-transform duration-1000 group shadow-2xl">
                            <div className="w-full h-full bg-[url('/assets/philosophy_2.png')] bg-cover bg-center grayscale opacity-60 group-hover:opacity-100 transition-all duration-1000"></div>
                        </div>
                        {/* Floating Text Element */}
                        <div className="absolute -top-12 left-1/2 -translate-x-1/2 md:translate-x-0 md:-right-24 md:top-1/2 md:-translate-y-1/2 z-20">
                            <div className="md:rotate-90 origin-center text-[10px] tracking-[1.5em] uppercase text-primary whitespace-nowrap bg-bg-main px-4 py-2 border border-border-main">
                                Resilience through adaptation
                            </div>
                        </div>
                    </div>

                    <div className="col-span-12 md:col-span-4 md:col-start-9 space-y-6 md:space-y-8 order-1 md:order-2 mb-24 md:mb-0 md:-ml-24 z-10 bg-bg-main/50 backdrop-blur-sm p-6 md:p-8 border border-border-main">
                        <h3 className="text-4xl md:text-5xl font-serif text-text-main leading-none uppercase italic">
                            <TextReveal>Formulated <br />for the Void</TextReveal>
                        </h3>
                        <p className="text-base md:text-lg text-text-muted leading-relaxed font-light">
                            <TextReveal>
                                Our ingredients are sourced from extreme environments — adapted to thrive in silence, pressure, and cold. They do not fight your skin; they teach it resilience.
                            </TextReveal>
                        </p>
                        <div className="pt-4">
                            <button className="px-8 py-3 bg-text-main text-bg-main text-[10px] uppercase tracking-[0.4em] font-medium hover:bg-secondary transition-colors w-full md:w-auto">
                                Explore Sourcing
                            </button>
                        </div>
                    </div>
                </div>

                {/* Closing Quote */}
                <div className="mt-40 md:mt-80 text-center max-w-4xl mx-auto px-6">
                    <blockquote className="text-3xl md:text-6xl font-serif italic text-text-main/80 leading-snug">
                        <TextReveal>“The return is not a destination, but a deepening of the soul as mirrored in the skin.”</TextReveal>
                    </blockquote>
                    <cite className="block mt-8 md:mt-12 text-[10px] md:text-[12px] uppercase tracking-[0.8em] md:tracking-[1em] text-primary not-italic">— The Saturn Ethos</cite>
                </div>
            </div>

            {/* Marquee Slogans */}
            <div className="mt-64 border-y border-border-main py-12 flex overflow-hidden select-none group">
                <div className="flex animate-marquee whitespace-nowrap gap-12 items-center">
                    {slogans.concat(slogans).map((slogan, i) => (
                        <React.Fragment key={i}>
                            <span className="text-[10px] md:text-xs uppercase tracking-[0.8em] text-text-muted font-light group-hover:text-primary transition-colors duration-500">
                                {slogan}
                            </span>
                            <div className="w-1.5 h-1.5 rounded-full bg-primary/30"></div>
                        </React.Fragment>
                    ))}
                </div>
            </div>

            <style>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-marquee {
                    animation: marquee 40s linear infinite;
                }
            `}</style>
        </section>
    );
};

export default Philosophy;

