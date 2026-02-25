import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { cn } from '../../utils/cn';

gsap.registerPlugin(ScrollTrigger);

const Section = ({
    children,
    id,
    className,
    dark = false,
    containerClass,
    noPadding = false,
    animate = true
}) => {
    const sectionRef = useRef(null);

    useEffect(() => {
        if (!animate) return;

        const ctx = gsap.context(() => {
            // Find all elements with animate-in class within this section
            const elements = gsap.utils.toArray('.animate-in');

            if (elements.length > 0) {
                gsap.fromTo(elements,
                    {
                        y: 30,
                        opacity: 0
                    },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.8,
                        stagger: 0.12,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: 'top 80%',
                            toggleActions: 'play none none none'
                        }
                    }
                );
            }
        }, sectionRef);

        return () => ctx.revert();
    }, [animate]);

    return (
        <section
            id={id}
            ref={sectionRef}
            className={cn(
                'relative w-full',
                dark ? 'dark-section' : 'light-section',
                !noPadding && 'py-20 md:py-32',
                className
            )}
        >
            {/* Optional Noise Overlay */}
            {dark && <div className="noise-overlay" />}

            <div className={cn('container mx-auto px-4 md:px-8 max-w-7xl relative z-10', containerClass)}>
                {children}
            </div>
        </section>
    );
};

export default Section;
