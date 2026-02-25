import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { cn } from '../../utils/cn'; // Will create this

const Button = ({
    children,
    variant = 'primary',
    className,
    href,
    onClick,
    type = 'button',
    icon: Icon
}) => {
    const buttonRef = useRef(null);

    useEffect(() => {
        const button = buttonRef.current;
        if (!button) return;

        const handleMouseEnter = () => {
            gsap.to(button, {
                scale: 1.03,
                duration: 0.3,
                ease: 'power2.out',
            });

            const bgSpan = button.querySelector('.bg-slide');
            if (bgSpan && variant === 'primary') {
                gsap.to(bgSpan, {
                    x: '0%',
                    duration: 0.4,
                    ease: 'power3.out'
                });
            }
        };

        const handleMouseLeave = () => {
            gsap.to(button, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out',
            });

            const bgSpan = button.querySelector('.bg-slide');
            if (bgSpan && variant === 'primary') {
                gsap.to(bgSpan, {
                    x: '-100%',
                    duration: 0.4,
                    ease: 'power3.in'
                });
            }
        };

        button.addEventListener('mouseenter', handleMouseEnter);
        button.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            button.removeEventListener('mouseenter', handleMouseEnter);
            button.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [variant]);

    const baseStyles = "relative inline-flex items-center justify-center font-bold transition-all duration-300 rounded-full overflow-hidden";

    const variants = {
        primary: "bg-accent text-white px-8 py-4 shadow-lg hover:shadow-accent/40",
        ghost: "bg-transparent border-2 border-white/20 text-white px-8 py-4 hover:border-white hover:bg-white/5",
        outline: "bg-transparent border-2 border-accent text-accent px-8 py-4 hover:bg-accent/10"
    };

    const content = (
        <>
            {variant === 'primary' && (
                <span
                    className="bg-slide absolute inset-0 bg-accent-hover transform -translate-x-full z-0"
                    aria-hidden="true"
                />
            )}
            <span className="relative z-10 flex items-center gap-2">
                {Icon && <Icon className="w-5 h-5" />}
                {children}
            </span>
        </>
    );

    if (href) {
        if (href.startsWith('tel:') || href.startsWith('mailto:')) {
            return (
                <a
                    ref={buttonRef}
                    href={href}
                    className={cn(baseStyles, variants[variant], className)}
                >
                    {content}
                </a>
            );
        }
        return (
            <a
                ref={buttonRef}
                href={href}
                className={cn(baseStyles, variants[variant], className)}
            >
                {content}
            </a>
        );
    }

    return (
        <button
            ref={buttonRef}
            type={type}
            onClick={onClick}
            className={cn(baseStyles, variants[variant], className)}
        >
            {content}
        </button>
    );
};

export default Button;
