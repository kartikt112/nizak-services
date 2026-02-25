import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { Sparkles, PhoneCall, Star, CheckCircle2 } from 'lucide-react';
import Button from '../shared/Button';
import Section from '../shared/Section';

const Hero = ({ onOpenPopup }) => {
    const containerRef = useRef(null);

    useEffect(() => {
        // Entrance Animation Sequence
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

            tl.from('.hero-badge', { y: 20, opacity: 0, duration: 0.6, delay: 0.2 })
                .from('.hero-title-line', { y: 40, opacity: 0, duration: 0.8, stagger: 0.15 }, '-=0.4')
                .from('.hero-subtitle', { y: 20, opacity: 0, duration: 0.6 }, '-=0.4')
                .from('.hero-cta', { y: 20, opacity: 0, duration: 0.6, stagger: 0.1 }, '-=0.4')
                .from('.hero-proof', { y: 20, opacity: 0, duration: 0.6 }, '-=0.4')
                .from('.hero-image-card', {
                    x: 40,
                    opacity: 0,
                    duration: 1,
                    ease: 'power4.out'
                }, '-=0.8');
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <Section
            id="home"
            dark
            noPadding
            animate={false} // Custom animation handled inside
            className="min-h-[100vh] flex pt-[100px] pb-12 relative overflow-hidden"
        >
            {/* Cinematic Background Elements */}
            <div className="absolute inset-0 bg-primary z-0">
                {/* Background Image with heavy overlay */}
                <div
                    className="absolute inset-0 opacity-[0.15] mix-blend-luminosity bg-cover bg-center"
                    style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=2000&auto=format&fit=crop")' }}
                />
                {/* Dark to Transparent Gradient */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/40" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent" />

                {/* Pink Glows for 'Golden Shield -> Pink Luxury' requirement */}
                <div className="absolute top-1/4 -right-1/4 w-[800px] h-[800px] bg-accent/20 rounded-full blur-[150px] mix-blend-screen pointer-events-none" />
                <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-accent/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none" />
            </div>

            <div ref={containerRef} className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                    {/* Left Column: Text & CTA */}
                    <div className="lg:col-span-7 pt-10">
                        {/* Small SEO Element */}
                        <div className="hero-badge inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 text-accent font-mono text-xs uppercase tracking-widest font-bold mb-6">
                            <Sparkles className="w-3 h-3" />
                            #1 Trusted Cleaners in Scranton
                        </div>

                        {/* Main Headline */}
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-sans font-black tracking-tighter leading-[1.05] text-white mb-6">
                            <div className="hero-title-line overflow-hidden">
                                <span className="block prestige-text font-normal text-3xl md:text-4xl lg:text-5xl text-accent mb-2">Spotless spaces</span>
                            </div>
                            <div className="hero-title-line">Your Premier Cleaning</div>
                            <div className="hero-title-line">Solution in PA.</div>
                        </h1>

                        {/* Subtitle */}
                        <p className="hero-subtitle text-lg md:text-xl text-light/70 max-w-2xl mb-10 leading-relaxed">
                            From commercial storefronts to residential havens, we deliver immaculate results with high-quality, eco-friendly products. Over 10 years of trusted experience.
                        </p>

                        {/* Buttons */}
                        <div className="hero-cta flex flex-wrap items-center gap-4 mb-12">
                            <Button onClick={onOpenPopup} variant="primary">
                                Get Your Free Estimate
                            </Button>
                            <Button href="tel:5708007969" variant="ghost" icon={PhoneCall}>
                                (570) 800-7969
                            </Button>
                        </div>

                        {/* Social Proof Badges */}
                        <div className="hero-proof flex flex-wrap gap-4 items-center">
                            <div className="glass-card rounded-2xl p-4 flex items-center gap-4 pr-6">
                                <div className="flex -space-x-3">
                                    {[
                                        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80",
                                        "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100&q=80",
                                        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&h=100&q=80",
                                        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&h=100&q=80"
                                    ].map((url, i) => (
                                        <div key={i} className={`w-10 h-10 rounded-full border-2 border-primary bg-light/10 overflow-hidden flex items-center justify-center`}>
                                            <img src={url} alt="Customer" className="w-full h-full object-cover mix-blend-luminosity opacity-80" />
                                        </div>
                                    ))}
                                </div>
                                <div>
                                    <div className="flex items-center text-accent mb-1">
                                        {[...Array(5)].map((_, i) => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                                    </div>
                                    <div className="text-xs font-bold text-white uppercase tracking-wider">5-Star Rated Service</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-sm font-semibold text-light/60">
                                <CheckCircle2 className="w-5 h-5 text-accent" />
                                Licensed & Insured
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Visual Element / Trust Card */}
                    <div className="lg:col-span-5 relative hidden lg:block hero-image-card">
                        <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] shadow-[0_20px_50px_rgba(236,72,153,0.15)] ring-1 ring-white/10 group">
                            <img
                                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800&auto=format&fit=crop"
                                alt="Professional Cleaning"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent opacity-80" />

                            {/* Floating Trust Badge */}
                            <div className="absolute bottom-8 left-8 right-8 glass-card rounded-2xl p-6 backdrop-blur-xl bg-primary/40 border border-white/20">
                                <div className="text-5xl font-mono font-bold text-accent mb-2">10<span className="text-3xl">+</span></div>
                                <div className="text-white font-bold text-lg mb-1 tracking-tight">Years of Excellence</div>
                                <p className="text-light/70 text-sm m-0">Delivering quality and reliable cleaning services across Scranton, PA.</p>
                            </div>
                        </div>

                        {/* Decorative dots grid behind */}
                        <div className="absolute -top-8 -right-8 -z-10 w-32 h-32" style={{ backgroundImage: 'radial-gradient(rgba(236,72,153,0.3) 2px, transparent 2px)', backgroundSize: '16px 16px' }}></div>
                    </div>

                </div>
            </div>
        </Section>
    );
};

export default Hero;
