export default function HeroContent({ tilt = { mouseX: 0, mouseY: 0 }, isMobile = false }) {
    // Parallax only on desktop
    const textParallax = isMobile ? { x: 0, y: 0 } : { x: tilt.mouseX * -8, y: tilt.mouseY * -8 };
    const portraitParallax = isMobile ? { x: 0, y: 0 } : { x: tilt.mouseX * -20, y: tilt.mouseY * -15 };
    const floatingParallax = isMobile ? { x: 0, y: 0 } : { x: tilt.mouseX * -12, y: tilt.mouseY * -10 };

    if (isMobile) {
        // --- MOBILE LAYOUT: Clean vertical stack ---
        return (
            <div className="relative flex-1 flex flex-col items-center justify-center px-4 pt-20 pb-4 z-10 overflow-hidden">
                {/* Mobile headline — stacked, sized to fit without clipping */}
                <h1
                    className="font-anton text-white uppercase tracking-[0.02em] text-center select-text leading-[0.85] mb-4 w-full"
                    style={{ fontSize: 'clamp(38px, 14vw, 70px)' }}
                >
                    NEW
                    <br />
                    DESIGN
                    <br />
                    ERA
                </h1>

                {/* Portrait — sized proportionally, below headline */}
                <div className="relative w-full flex items-center justify-center my-4 pointer-events-none">
                    <img
                        src="/portrait.png"
                        alt="Portrait of Olivia"
                        className="brush-mask-organic pointer-events-none object-cover"
                        style={{
                            width: 'clamp(150px, 50vw, 240px)',
                            height: 'clamp(190px, 65vw, 310px)',
                        }}
                    />
                </div>

                {/* Floating text — stacked below portrait */}
                <div className="w-full px-1 mt-4 space-y-3">
                    <div>
                        <p className="font-inter text-white text-[9px] uppercase tracking-[0.08em] leading-relaxed opacity-90">
                            <span className="opacity-60">// </span>
                            I'm Olivia — a freelance
                        </p>
                        <p className="font-inter text-white text-[9px] uppercase tracking-[0.08em] leading-relaxed opacity-90">
                            UI/UX designer crafting bold
                        </p>
                        <p className="font-inter text-white text-[9px] uppercase tracking-[0.08em] leading-relaxed opacity-90">
                            digital experiences that drive
                        </p>
                        <p className="font-inter text-white text-[9px] uppercase tracking-[0.08em] leading-relaxed opacity-90">
                            real results.
                        </p>
                    </div>

                    <div>
                        <p className="font-inter text-white text-[9px] uppercase tracking-[0.08em] leading-relaxed opacity-90">
                            <span className="opacity-60">// </span>
                            DESIGN THAT
                        </p>
                        <p className="font-inter text-white text-[9px] uppercase tracking-[0.08em] leading-relaxed opacity-90">
                            SPEAKS YOUR BRAND
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    // --- DESKTOP LAYOUT: Absolute positioning with parallax ---
    return (
        <div className="relative w-full min-h-screen flex flex-col items-center justify-center px-10 z-10">
            {/* Main Headline */}
            <div className="relative w-full flex items-center justify-center">
                <h1
                    className="font-anton text-white uppercase tracking-[0.05em] text-center z-10 select-text leading-[0.9]"
                    style={{
                        fontSize: 'clamp(80px, 12vw, 180px)',
                        transform: `translate3d(${textParallax.x}px, ${textParallax.y}px, 20px)`,
                        transition: 'transform 0.15s ease-out',
                    }}
                >
                    NEW DESIGN ERA
                </h1>

                {/* Central Portrait Image with Brush Mask — Foreground layer */}
                <div
                    className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none"
                    style={{
                        transform: `translate3d(${portraitParallax.x}px, ${portraitParallax.y}px, 60px)`,
                        transition: 'transform 0.15s ease-out',
                    }}
                >
                    <img
                        src="/portrait.png"
                        alt="Portrait of Olivia"
                        className="brush-mask-organic pointer-events-none object-cover"
                        style={{
                            width: 'clamp(220px, 30vw, 400px)',
                            height: 'clamp(280px, 38vw, 500px)',
                        }}
                    />
                </div>
            </div>

            {/* Floating Elements */}
            <div className="relative w-full mt-0">
                {/* Bottom-Left Intro */}
                <div
                    className="absolute bottom-[-80px] left-0 max-w-sm z-30"
                    style={{
                        transform: `translate3d(${floatingParallax.x}px, ${floatingParallax.y}px, 40px)`,
                        transition: 'transform 0.15s ease-out',
                    }}
                >
                    <p className="font-inter text-white text-xs uppercase tracking-[0.15em] leading-relaxed opacity-90">
                        <span className="opacity-60">// </span>
                        I'm Olivia — a freelance
                    </p>
                    <p className="font-inter text-white text-xs uppercase tracking-[0.15em] leading-relaxed opacity-90">
                        UI/UX designer crafting bold
                    </p>
                    <p className="font-inter text-white text-xs uppercase tracking-[0.15em] leading-relaxed opacity-90">
                        digital experiences that drive
                    </p>
                    <p className="font-inter text-white text-xs uppercase tracking-[0.15em] leading-relaxed opacity-90">
                        real results.
                    </p>
                </div>

                {/* Right-Middle Tagline */}
                <div
                    className="absolute bottom-[-60px] right-0 text-right z-30"
                    style={{
                        transform: `translate3d(${floatingParallax.x * 0.8}px, ${floatingParallax.y * 0.8}px, 35px)`,
                        transition: 'transform 0.15s ease-out',
                    }}
                >
                    <p className="font-inter text-white text-xs uppercase tracking-[0.15em] leading-relaxed opacity-90">
                        <span className="opacity-60">// </span>
                        DESIGN THAT
                    </p>
                    <p className="font-inter text-white text-xs uppercase tracking-[0.15em] leading-relaxed opacity-90">
                        SPEAKS YOUR BRAND
                    </p>
                </div>
            </div>
        </div>
    );
}
