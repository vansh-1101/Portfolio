export default function AmbientBackground({ tilt = { mouseX: 0, mouseY: 0 } }) {
    // Background layer moves the least (far depth) — subtle parallax
    const bgParallax = { x: tilt.mouseX * -4, y: tilt.mouseY * -4 };

    return (
        <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none" aria-hidden="true">
            {/* Large faint SVG text watermark — moves subtly */}
            <div
                className="absolute inset-0 flex items-center justify-center"
                style={{
                    transform: `translate3d(${bgParallax.x}px, ${bgParallax.y}px, -30px) scale(1.06)`,
                    transition: 'transform 0.2s ease-out',
                }}
            >
                <span
                    className="font-anton text-[30vw] md:text-[25vw] uppercase tracking-[0.1em] text-white select-none"
                    style={{
                        opacity: 0.08,
                        filter: 'blur(4px)',
                        lineHeight: 1,
                    }}
                >
                    OLIVIA
                </span>
            </div>

            {/* Glow blob — bottom right */}
            <div
                className="absolute mix-blend-screen opacity-60"
                style={{
                    bottom: '-50px',
                    right: '-50px',
                    width: '300px',
                    height: '300px',
                    background: 'radial-gradient(circle, #F4791B 0%, transparent 70%)',
                    filter: 'blur(80px)',
                    transform: `translate3d(${bgParallax.x * 0.5}px, ${bgParallax.y * 0.5}px, -50px)`,
                    transition: 'transform 0.2s ease-out',
                }}
            />

            {/* Glow blob — bottom left */}
            <div
                className="absolute mix-blend-screen opacity-60"
                style={{
                    bottom: '-80px',
                    left: '-100px',
                    width: '600px',
                    height: '300px',
                    background: 'radial-gradient(ellipse, #F4791B 0%, transparent 70%)',
                    filter: 'blur(80px)',
                    transform: `translate3d(${bgParallax.x * 0.5}px, ${bgParallax.y * 0.5}px, -50px)`,
                    transition: 'transform 0.2s ease-out',
                }}
            />
        </div>
    );
}
