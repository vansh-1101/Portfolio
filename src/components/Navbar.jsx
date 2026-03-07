import { useState } from 'react';

export default function Navbar() {
    const [hoveredLink, setHoveredLink] = useState(null);
    const [hireHovered, setHireHovered] = useState(false);

    const navLinks = ['PROJECTS', 'BLOG', 'ABOUT', 'RESUME'];

    return (
        <nav className="absolute top-0 left-0 w-full z-50 px-4 py-4 md:px-10 md:py-7 flex items-center justify-between">
            {/* Logo — smaller on mobile to prevent cut-off */}
            <div className="font-inter text-white text-[11px] md:text-base tracking-[0.2em] md:tracking-[0.3em] uppercase font-medium select-none whitespace-nowrap">
                ✱ VIKTORODDY
            </div>

            {/* Center Nav Links — Desktop only */}
            <div className="hidden md:flex items-center gap-8">
                {navLinks.map((link) => (
                    <a
                        key={link}
                        href={`#${link.toLowerCase()}`}
                        className="font-inter text-white text-xs tracking-[0.2em] uppercase transition-opacity duration-300"
                        style={{ opacity: hoveredLink && hoveredLink !== link ? 0.5 : 1 }}
                        onMouseEnter={() => setHoveredLink(link)}
                        onMouseLeave={() => setHoveredLink(null)}
                    >
                        {link}
                    </a>
                ))}
            </div>

            {/* Hire Me CTA — smaller circle on mobile */}
            <div
                className="flex items-center gap-2 md:gap-3 cursor-pointer group"
                onMouseEnter={() => setHireHovered(true)}
                onMouseLeave={() => setHireHovered(false)}
            >
                <span className="font-inter text-white text-[10px] md:text-xs tracking-[0.15em] md:tracking-[0.2em] uppercase hidden sm:inline">
          // HIRE ME
                </span>
                <div
                    className="w-9 h-9 md:w-10 md:h-10 rounded-full border-2 border-white flex items-center justify-center transition-all duration-300 shrink-0"
                    style={{
                        backgroundColor: hireHovered ? 'white' : 'transparent',
                    }}
                >
                    <svg
                        width="12"
                        height="12"
                        viewBox="0 0 14 14"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="transition-colors duration-300"
                    >
                        <path
                            d="M1 13L13 1M13 1H3M13 1V11"
                            stroke={hireHovered ? '#fd2601' : 'white'}
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                    </svg>
                </div>
            </div>
        </nav>
    );
}
