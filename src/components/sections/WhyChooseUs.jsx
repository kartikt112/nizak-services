import React from 'react';
import Section from '../shared/Section';
import Button from '../shared/Button';
import { Target, Leaf, HeartHandshake, PhoneCall } from 'lucide-react';

const WhyChooseUs = ({ onOpenPopup }) => {
    const reasons = [
        {
            icon: Target,
            title: "Meticulous Attention to Detail",
            desc: "We leave no stone unturned. Our rigorous cleaning protocols ensure every corner of your space is immaculate and sanitized."
        },
        {
            icon: Leaf,
            title: "Eco-Friendly Approach",
            desc: "Our commitment to the environment means we use safe, non-toxic products that protect your family, employees, and the planet."
        },
        {
            icon: HeartHandshake,
            title: "Unmatched Reliability",
            desc: "We show up on time, every time. Our vetting process ensures you have trustworthy professionals securing your peace of mind."
        }
    ];

    return (
        <Section id="why-us" dark className="relative overflow-hidden">
            {/* Texture Background */}
            <div
                className="absolute inset-0 opacity-10 mix-blend-overlay bg-cover bg-center pointer-events-none"
                style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1542013936693-884638332954?q=80&w=2000&auto=format&fit=crop")' }}
            />
            <div className="absolute inset-0 bg-primary/90 pointer-events-none" />

            <div className="container relative z-10 mx-auto max-w-7xl animate-in">
                <div className="text-center mb-16 md:mb-20">
                    <div className="inline-flex items-center gap-3 mb-6">
                        <span className="w-8 h-px bg-accent rounded-full block" />
                        <span className="text-xs font-bold text-accent uppercase tracking-widest">Why Choose Us?</span>
                        <span className="w-8 h-px bg-accent rounded-full block" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black font-heading tracking-tighter text-white mb-6">
                        The <span className="text-accent underline decoration-accent/30 underline-offset-8">Nizak</span> Standard
                    </h2>
                    <p className="text-lg text-light/70 max-w-2xl mx-auto">
                        We don't just clean; we transform spaces. Our mission is to provide exceptional cleaning solutions tailored to your absolute highest expectations.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
                    {reasons.map((reason, idx) => (
                        <div
                            key={idx}
                            className="glass-card rounded-[2rem] p-8 md:p-10 relative group hover:bg-white-[0.08] transition-all duration-300"
                        >
                            {/* Pink Glow Decoration */}
                            <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent/20 rounded-full blur-[40px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                            <div className="w-14 h-14 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-6">
                                <reason.icon className="w-7 h-7" />
                            </div>

                            <h3 className="text-2xl font-bold font-heading text-white tracking-tight mb-4">
                                {reason.title}
                            </h3>

                            <p className="text-light/60 leading-relaxed mb-0">
                                {reason.desc}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-in">
                    <Button onClick={onOpenPopup} variant="primary">
                        Get Your Free Quote
                    </Button>
                    <div className="flex items-center gap-3 text-white font-bold">
                        <span className="text-light/50 font-normal">or call</span>
                        <a href="tel:5708007969" className="flex items-center gap-2 hover:text-accent transition-colors">
                            <PhoneCall className="w-5 h-5 text-accent" />
                            (570) 800-7969
                        </a>
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default WhyChooseUs;
