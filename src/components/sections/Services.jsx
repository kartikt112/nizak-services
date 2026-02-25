import React from 'react';
import Section from '../shared/Section';
import { Building2, HardHat, Home, ArrowRight } from 'lucide-react';

const Services = () => {
    const servicesData = [
        {
            id: "Commercial",
            icon: Building2,
            title: "Commercial Cleaning",
            desc: "Tailored cleaning solutions for your unique business needs. We foster a clean, healthy environment essential for workplace productivity.",
        },
        {
            id: "Construction",
            icon: HardHat,
            title: "Construction Cleaning",
            desc: "Outstanding post-construction cleaning that surpasses expectations. We prepare new spaces to be immaculate and ready for business.",
        },
        {
            id: "Residential",
            icon: Home,
            title: "Residential Cleaning",
            desc: "Reliable and meticulous house cleaning. Delivering safe product usage and attention to detail so you can enjoy a spotless home.",
        }
    ];

    return (
        <Section id="services" dark>
            <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24 animate-in">
                <div className="inline-flex items-center gap-3 mb-6">
                    <span className="w-8 h-px bg-accent rounded-full block" />
                    <span className="text-xs font-bold text-accent uppercase tracking-widest px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10">Our Solutions</span>
                    <span className="w-8 h-px bg-accent rounded-full block" />
                </div>
                <h2 className="text-4xl md:text-6xl font-black font-heading tracking-tighter text-white mb-6">
                    Comprehensive <span className="prestige-text text-accent font-normal italic">Cleaning</span> Services
                </h2>
                <p className="text-lg text-light/70">
                    At Nizak Services, we design our services to ensure every space is immaculate, promoting a healthier lifestyle and reflecting the quality of our brand.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                {servicesData.map((service, idx) => (
                    <div
                        key={service.id}
                        className="group relative bg-white/5 border border-white/10 rounded-3xl p-8 md:p-10 hover:bg-white/[0.08] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(236,72,153,0.1)] overflow-hidden animate-in"
                    >
                        {/* Top Border Hover Effect */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-accent to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center" />

                        {/* Background Glow on hover */}
                        <div className="absolute top-1/4 -right-1/4 w-48 h-48 bg-accent/20 rounded-full blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                        <div className="w-16 h-16 rounded-2xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-8 group-hover:scale-110 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                            <service.icon className="w-8 h-8" />
                        </div>

                        <h3 className="text-2xl font-bold font-heading text-white tracking-tight mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-white/70 transition-colors">
                            {service.title}
                        </h3>

                        <p className="text-light/60 leading-relaxed mb-8">
                            {service.desc}
                        </p>

                        {/* Simulated Link */}
                        <a href="#contact" className="inline-flex items-center gap-2 text-sm font-bold text-accent group-hover:text-white transition-colors mt-auto">
                            Learn More
                            <span className="w-6 h-6 rounded-full bg-accent/10 group-hover:bg-accent flex items-center justify-center transition-colors">
                                <ArrowRight className="w-3.5 h-3.5" />
                            </span>
                        </a>
                    </div>
                ))}
            </div>
        </Section>
    );
};

export default Services;
