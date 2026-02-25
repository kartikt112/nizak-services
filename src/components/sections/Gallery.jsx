import React from 'react';
import Section from '../shared/Section';
import { Maximize2 } from 'lucide-react';

const Gallery = () => {
    const photos = [
        { url: "https://images.unsplash.com/photo-1542013936693-884638332954?q=80&w=800&auto=format&fit=crop", category: "Commercial" },
        { url: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800&auto=format&fit=crop", category: "Residential" },
        { url: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?q=80&w=800&auto=format&fit=crop", category: "Detailing" },
        { url: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800", category: "Office" },
        { url: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?q=80&w=800&auto=format&fit=crop", category: "Kitchen" },
        { url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop", category: "Construction" },
    ];

    return (
        <Section id="gallery" dark className="bg-primary overflow-hidden">
            <div className="text-center mb-16 animate-in">
                <div className="inline-flex items-center gap-3 mb-6">
                    <span className="w-8 h-px bg-accent block" />
                    <span className="text-xs font-bold text-accent uppercase tracking-widest">Our Work</span>
                    <span className="w-8 h-px bg-accent block" />
                </div>
                <h2 className="text-4xl md:text-5xl font-black font-heading tracking-tighter text-white mb-6">
                    Spotless Spaces <span className="prestige-text text-accent font-normal italic">Revealed</span>
                </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 animate-in">
                {photos.map((photo, idx) => (
                    <div
                        key={idx}
                        className="group relative aspect-[4/3] rounded-3xl overflow-hidden cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-primary/40 group-hover:bg-primary/10 transition-colors z-10 duration-500" />
                        <img
                            src={photo.url}
                            alt={`${photo.category} Cleaning Result by Nizak`}
                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                            loading="lazy"
                        />

                        {/* Hover Content */}
                        <div className="absolute inset-0 z-20 flex flex-col justify-between p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <div className="flex justify-end">
                                <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-accent hover:border-accent border border-white/20 transition-colors">
                                    <Maximize2 className="w-5 h-5" />
                                </div>
                            </div>
                            <div>
                                <span className="inline-block px-3 py-1 bg-accent text-white text-xs font-bold uppercase tracking-wider rounded-full mb-2">
                                    {photo.category}
                                </span>
                                <h4 className="text-white font-bold font-heading text-lg">Spotless Result</h4>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
};

export default Gallery;
