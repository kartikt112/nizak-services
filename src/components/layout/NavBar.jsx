import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { cn } from '../../utils/cn';

const NavBar = ({ onOpenPopup }) => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'Services', href: '#services' },
        { name: 'About', href: '#about' },
        { name: 'Reviews', href: '#reviews' },
        { name: 'Service Areas', href: '#areas' },
        { name: 'Contact', href: '#contact' },
    ];

    const handleNavClick = (e, href) => {
        e.preventDefault();
        setMobileMenuOpen(false);

        // Quick timeout to allow menu to close before scrolling
        setTimeout(() => {
            const target = document.querySelector(href);
            if (target) {
                // Offset for sticky nav
                const offset = 80;
                const targetPos = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({
                    top: targetPos,
                    behavior: 'smooth'
                });
            }
        }, 100);
    };

    return (
        <>
            <header
                className={cn(
                    "sticky top-0 left-0 w-full z-50 transition-all duration-300",
                    scrolled
                        ? "bg-primary/95 backdrop-blur-xl border-b border-accent/20 shadow-lg py-4"
                        : "bg-primary/90 md:bg-primary py-4"
                )}
            >
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="flex items-center justify-between">

                        {/* Logo */}
                        <a href="#home" onClick={(e) => handleNavClick(e, '#home')} className="flex items-center group relative z-50">
                            <span className="font-heading text-xl md:text-2xl font-black tracking-tight text-white uppercase">
                                Nizak <span className="text-accent group-hover:text-light transition-colors duration-300">Services</span>
                            </span>
                        </a>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    onClick={(e) => handleNavClick(e, link.href)}
                                    className="text-sm font-semibold text-light/80 hover:text-accent transition-colors relative group"
                                >
                                    {link.name}
                                    <span className="absolute -bottom-1 inset-x-0 h-px bg-accent transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                                </a>
                            ))}
                        </nav>

                        {/* Right: CTA & Mobile Toggle */}
                        <div className="flex items-center gap-4 relative z-50">
                            <button
                                onClick={onOpenPopup}
                                className="hidden md:flex bg-accent hover:bg-accent-hover text-white px-6 py-2.5 rounded-full font-bold text-sm transition-all shadow-[0_0_15px_rgba(236,72,153,0.3)] hover:shadow-[0_0_25px_rgba(236,72,153,0.5)] transform hover:scale-105"
                            >
                                Get a quote now
                            </button>

                            <button
                                className="lg:hidden p-2 text-white"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                aria-label="Toggle menu"
                            >
                                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                            </button>
                        </div>

                    </div>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <div
                className={cn(
                    "fixed inset-0 bg-primary/98 backdrop-blur-3xl z-40 transition-transform duration-500 ease-in-out lg:hidden flex flex-col justify-center items-center",
                    mobileMenuOpen ? "translate-x-0" : "translate-x-full"
                )}
            >
                <nav className="flex flex-col items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={(e) => handleNavClick(e, link.href)}
                            className="text-3xl font-bold text-white hover:text-accent transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                    <button
                        onClick={() => {
                            setMobileMenuOpen(false);
                            onOpenPopup();
                        }}
                        className="mt-4 bg-accent text-white px-8 py-4 rounded-full font-bold text-xl shadow-[0_0_20px_rgba(236,72,153,0.4)]"
                    >
                        Get a quote now
                    </button>
                </nav>
            </div>
        </>
    );
};

export default NavBar;
