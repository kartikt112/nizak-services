import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { CheckCircle2, ShieldCheck, Leaf } from 'lucide-react';
import Section from '../shared/Section';

const About = () => {
    const counterRef1 = useRef(null);
    const counterRef2 = useRef(null);

    useEffect(() => {
        // Quick number counter
        const ctx = gsap.context(() => {
            gsap.to(counterRef1.current, {
                innerHTML: 10,
                duration: 2,
                snap: { innerHTML: 1 },
                scrollTrigger: {
                    trigger: counterRef1.current,
                    start: 'top 80%',
                }
            });
            gsap.to(counterRef2.current, {
                innerHTML: 100,
                duration: 2,
                snap: { innerHTML: 1 },
                scrollTrigger: {
                    trigger: counterRef2.current,
                    start: 'top 80%',
                }
            });
        });
        return () => ctx.revert();
    }, []);

    return (
        <Section id="about" className="overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                {/* Visual Side */}
                <div className="relative animate-in">
                    <div className="relative rounded-[2rem] overflow-hidden aspect-square max-w-lg mx-auto md:mx-0 shadow-2xl z-10">
                        <img
                            src="https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=800&auto=format&fit=crop"
                            alt="Our Cleaning Professional"
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-primary/20 mix-blend-multiply" />
                    </div>

                    {/* Floating Status Box */}
                    <div className="absolute -bottom-8 -right-4 md:-right-8 bg-white p-6 md:p-8 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] z-20 max-w-[280px]">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                                <ShieldCheck className="w-6 h-6" />
                            </div>
                            <div>
                                <div className="font-bold text-primary font-heading tracking-tight text-xl">Trusted</div>
                                <div className="text-xs text-dark-text/60 font-medium uppercase tracking-wider">Professionals</div>
                            </div>
                        </div>
                        <p className="text-sm font-medium text-dark-text/70 mb-0">Every member of our team is fully vetted and insured for your peace of mind.</p>
                    </div>

                    {/* Background decoration */}
                    <div className="absolute -left-12 top-12 w-64 h-64 bg-accent/5 rounded-full blur-[60px] -z-10" />
                </div>

                {/* Content Side */}
                <div className="animate-in">
                    <div className="flex items-center gap-3 mb-6">
                        <span className="w-12 h-0.5 bg-accent rounded-full block" />
                        <span className="text-xs font-bold text-accent uppercase tracking-widest">About Our Company</span>
                    </div>

                    <h2 className="text-4xl md:text-5xl font-black font-heading tracking-tighter text-primary mb-6 leading-tight">
                        Elevating the Standard of <br />
                        <span className="prestige-text text-accent font-normal italic">Cleanliness</span> in PA.
                    </h2>

                    <div className="space-y-4 text-dark-text/80 text-lg mb-8">
                        <p>
                            With over <strong className="text-primary font-black">10 years of experience</strong> in the commercial cleaning industry, Nizak Services has the knowledge and expertise to handle any cleaning job in Scranton and beyond.
                        </p>
                        <p>
                            We pride ourselves on our high level of client satisfaction. Our clients are our top priority, and we work hard to ensure we not only meet their needs, but exceed their expectations every single time.
                        </p>
                    </div>

                    {/* Differentiators */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
                        <div className="flex items-start gap-3">
                            <CheckCircle2 className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                            <div>
                                <div className="font-bold text-primary mb-1">Expert Team</div>
                                <div className="text-sm text-dark-text/70">Highly trained professionals for bespoke solutions.</div>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <Leaf className="w-6 h-6 text-accent shrink-0 mt-0.5" />
                            <div>
                                <div className="font-bold text-primary mb-1">Eco-Friendly Approach</div>
                                <div className="text-sm text-dark-text/70">Environmentally-friendly products minimizing footprint.</div>
                            </div>
                        </div>
                    </div>

                    {/* Stats Row */}
                    <div className="flex items-center gap-12 pt-8 border-t border-gray-200">
                        <div>
                            <div className="text-4xl md:text-5xl font-black font-mono tracking-tighter text-primary flex">
                                <span ref={counterRef1}>0</span>+
                            </div>
                            <div className="text-sm font-bold text-accent uppercase tracking-wider mt-2">Years Active</div>
                        </div>
                        <div>
                            <div className="text-4xl md:text-5xl font-black font-mono tracking-tighter text-primary flex">
                                <span ref={counterRef2}>0</span>%
                            </div>
                            <div className="text-sm font-bold text-accent uppercase tracking-wider mt-2">Satisfaction</div>
                        </div>
                    </div>

                </div>

            </div>
        </Section>
    );
};

export default About;
