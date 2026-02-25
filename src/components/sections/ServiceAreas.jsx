import React from 'react';
import Section from '../shared/Section';
import { MapPin, Navigation } from 'lucide-react';

const ServiceAreas = () => {
    const cities = [
        "Scranton", "Wilkes-Barre", "Dunmore", "Dickson City",
        "Moosic", "Clarks Summit", "Old Forge", "Taylor",
        "Archbald", "Peckville", "Throop", "Olyphant",
        "Pittston", "Avoca", "Carbondale", "Blakely"
    ];

    return (
        <Section id="areas" dark className="overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center animate-in">

                {/* Left: Text & Cities */}
                <div>
                    <div className="inline-flex items-center gap-3 mb-6">
                        <span className="w-8 h-px bg-accent rounded-full block" />
                        <span className="text-xs font-bold text-accent uppercase tracking-widest">Our Service Radius</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black font-heading tracking-tighter text-white mb-6 leading-tight">
                        Proudly Serving <br />
                        <span className="prestige-text text-accent font-normal italic">Scranton</span> & Beyond
                    </h2>
                    <p className="text-lg text-light/70 mb-10 leading-relaxed">
                        Headquartered at 1102 Greenridge, Scranton, PA, Nizak Services is your local partner for immaculate residential and commercial cleaning across the region.
                    </p>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-6">
                        {cities.map((city, idx) => (
                            <div key={idx} className="flex items-center gap-2 group cursor-default">
                                <MapPin className="w-4 h-4 text-accent/50 group-hover:text-accent transition-colors shrink-0" />
                                <span className="text-light/80 group-hover:text-white transition-colors text-sm font-medium">
                                    {city}, PA
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: Map Embed */}
                <div className="relative">
                    {/* Decorative Elements */}
                    <div className="absolute -inset-4 bg-gradient-to-tr from-accent/20 to-transparent rounded-[3rem] blur-2xl -z-10" />
                    <div className="absolute -top-6 -right-6 w-24 h-24 bg-accent/20 rounded-full blur-[30px]" />

                    <div className="relative rounded-[2rem] overflow-hidden shadow-[0_20px_50px_rgba(236,72,153,0.15)] ring-1 ring-white/10 aspect-square md:aspect-[4/3] bg-primary-light">
                        {/* Overlay Gradient for integration */}
                        <div className="absolute inset-0 border-8 border-primary-light/50 pointer-events-none rounded-[2rem] z-10 mix-blend-overlay" />

                        <iframe
                            title="Nizak Services Location"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d94354.27622879585!2d-75.75338692737671!3d41.408971842095945!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c52ceab7191d9b%3A0xc0fb1dcb4f2f995!2s1102%20Green%20Ridge%20St%2C%20Scranton%2C%20PA%2018509!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'grayscale(0.8) contrast(1.2) opacity(0.8)' }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="absolute inset-0"
                        />

                        {/* Floating Info Box on Map */}
                        <div className="absolute bottom-6 left-6 right-6 lg:left-8 lg:right-auto bg-primary/90 backdrop-blur-md p-5 rounded-2xl border border-white/10 z-20 flex items-start gap-4 shadow-2xl">
                            <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center shrink-0">
                                <Navigation className="w-5 h-5 text-accent" />
                            </div>
                            <div>
                                <div className="font-bold text-white mb-1">Nizak Services HQ</div>
                                <div className="text-sm text-light/70">1102 Greenridge St<br />Scranton, PA 18509</div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </Section>
    );
};

export default ServiceAreas;
