import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LogoSigil from '../UI/Assets/LogoSigil';
import celestialImg from '../../assets/products/celestial_cleanser.png';
import orbitImg from '../../assets/products/orbit_serum.png';
import nebulaImg from '../../assets/products/nebula_moisturizer.png';

gsap.registerPlugin(ScrollTrigger);

const ProductList = () => {
    const containerRef = useRef(null);

    const products = [
        {
            name: "Celestial Cleanser",
            price: "$45",
            desc: "Purify without stripping. Formulated with Saturnian botanicals.",
            img: celestialImg,
            accent: "from-saturn-violet/30"
        },
        {
            name: "Orbit Serum",
            price: "$85",
            desc: "Targeted renewal. Accelerated cellular orbiting technology.",
            img: orbitImg,
            accent: "from-blue-500/20"
        },
        {
            name: "Nebula Moisturizer",
            price: "$60",
            desc: "Hydration from the void. Deep space water retention.",
            img: nebulaImg,
            accent: "from-cosmic-plum/30"
        }
    ];

    useGSAP(() => {
        const cards = gsap.utils.toArray(".product-card");

        if (cards.length > 0) {
            gsap.fromTo(cards,
                { y: 60, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1.2,
                    stagger: 0.15,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: containerRef.current,
                        start: "top bottom-=100",
                        toggleActions: "play none none reverse",
                    }
                }
            );
        }
    }, { scope: containerRef });

    const handleMouseMove = (e) => {
        // Disable on touch devices
        if (window.matchMedia("(hover: none)").matches) return;

        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

        const shine = card.querySelector('.shine');
        if (shine) {
            shine.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.15) 0%, transparent 80%)`;
        }
    };

    const handleMouseLeave = (e) => {
        const card = e.currentTarget;
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
        const shine = card.querySelector('.shine');
        if (shine) {
            shine.style.background = 'transparent';
        }
    };

    return (
        <section ref={containerRef} className="relative w-full py-48 bg-bg-main flex flex-col items-center">
            {/* Ambient Background Glows */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 blur-[150px] rounded-full pointer-events-none"></div>

            <div className="text-center mb-16 md:mb-32 z-10 px-6">
                <span className="text-[10px] tracking-[0.8em] md:tracking-[1em] uppercase text-text-muted opacity-60">Act IV / Shop</span>
                <h2 className="text-5xl md:text-8xl font-serif mt-6 text-text-main">
                    The Ritual
                </h2>
                <p className="mt-4 text-xs md:text-sm text-text-muted/60 font-light tracking-widest uppercase">Essential Artifacts</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 max-w-7xl px-8 z-10 w-full">
                {products.map((product, index) => (
                    <div
                        key={index}
                        className="product-card group relative flex flex-col items-center p-12 border border-border-main hover:border-primary/40 transition-all duration-500 ease-out bg-card-bg backdrop-blur-2xl overflow-hidden cursor-pointer"
                        onMouseMove={handleMouseMove}
                        onMouseLeave={handleMouseLeave}
                        style={{ transformStyle: 'preserve-3d' }}
                    >
                        {/* Interactive Shine Layer */}
                        <div className="shine absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100"></div>

                        {/* Quick View Overlay */}
                        <div className="absolute inset-0 bg-primary/30 backdrop-blur-xl opacity-0 group-hover:opacity-100 lg:group-hover:opacity-100 active:opacity-100 transition-all duration-700 z-30 flex flex-col items-center justify-center p-8 pointer-events-none lg:pointer-events-auto">
                            <span className="text-[10px] tracking-[0.5em] uppercase text-white mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Quick View</span>
                            <p className="text-xs text-center text-white/90 font-light leading-relaxed translate-y-8 group-hover:translate-y-0 transition-transform duration-700 delay-75">
                                {product.desc}
                            </p>
                        </div>

                        {/* Product Image */}
                        <div className="relative w-full aspect-[4/5] mb-12 transform-gpu translate-z-20 group-hover:translate-z-40 transition-transform duration-700">
                            {/* Brand Overlay (Logo) */}
                            <div className="absolute top-4 left-4 z-20 opacity-40 group-hover:opacity-100 transition-opacity duration-500">
                                <LogoSigil className="w-8 h-8 text-white scale-75" />
                            </div>

                            <div className={`absolute inset-0 bg-gradient-to-tr ${product.accent} to-transparent blur-3xl opacity-0 group-hover:opacity-40 transition-opacity duration-700`}></div>

                            <div className="relative w-full h-full overflow-hidden border border-border-main shadow-2xl">
                                <img
                                    src={product.img}
                                    alt={product.name}
                                    className="w-full h-full object-cover scale-110 group-hover:scale-125 transition-transform duration-1000 group-hover:brightness-110"
                                />
                                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700"></div>
                            </div>
                        </div>

                        {/* Brand Line */}
                        <div className="w-8 h-[1px] bg-text-muted/30 mb-6 transform-gpu translate-z-10"></div>

                        <h3 className="text-2xl md:text-3xl font-serif text-text-main mb-3 transform-gpu translate-z-30">{product.name}</h3>
                        <span className="text-primary mb-6 block font-mono text-xs md:text-sm tracking-widest transform-gpu translate-z-20">{product.price}</span>

                        <button className="mt-12 w-full py-4 border border-border-main text-[10px] uppercase tracking-[0.5em] hover:bg-primary hover:text-white hover:border-primary transition-all duration-500 transform-gpu translate-z-40">
                            Acquire
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default ProductList;
