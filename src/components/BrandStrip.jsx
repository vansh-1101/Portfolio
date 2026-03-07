export default function BrandStrip() {
    const brands = ['GUCCI', 'ZARA', 'VOGUE', 'SONY', 'ZALORA'];

    return (
        <div className="w-full z-30 px-5 py-4 md:absolute md:bottom-10 md:left-0 md:px-10">
            <div className="flex flex-wrap items-center justify-center md:justify-between gap-4 md:gap-4">
                {brands.map((brand) => (
                    <span
                        key={brand}
                        className="font-inter text-white text-[10px] md:text-sm tracking-[0.3em] uppercase select-none opacity-50"
                    >
                        {brand}
                    </span>
                ))}
            </div>
        </div>
    );
}
