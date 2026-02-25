import React from 'react';
import { cn } from '../../utils/cn';

const TrustTicker = ({ dark = false, reversed = false }) => {
    const items = [
        "★ 10+ Years Experience",
        "★ Licensed & Insured",
        "★ 5-Star Rated Service",
        "★ Eco-Friendly Products",
        "★ Commercial & Residential",
        "★ Satisfaction Guaranteed",
        "★ Free Estimates",
    ];

    const duplicatedItems = [...items, ...items, ...items, ...items]; // Quadrupled for seamless infinite wrapping on ultrawide displays

    return (
        <div
            className={cn(
                "w-full overflow-hidden py-4 border-y border-white/10 relative shadow-xl z-20",
                dark ? "bg-primary-darkest text-accent" : "bg-accent text-white"
            )}
        >
            <div className={cn("flex w-[400%] md:w-[200%] items-center", reversed ? "animate-[marquee_25s_linear_infinite_reverse]" : "animate-marquee")}>
                {duplicatedItems.map((item, index) => (
                    <div
                        key={index}
                        className="flex-1 text-center font-heading text-xl md:text-2xl font-black uppercase tracking-widest whitespace-nowrap px-8"
                    >
                        {item}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TrustTicker;
