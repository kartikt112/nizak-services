import React, { useEffect, useRef } from 'react';
import Section from '../shared/Section';
import { Star, Quote } from 'lucide-react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

const Reviews = () => {
    const [emblaRef] = useEmblaCarousel(
        { loop: true, align: 'center', skipSnaps: false },
        [Autoplay({ delay: 5000, stopOnInteraction: true })]
    );

    const reviews = [
        {
            name: "Sarah Jenkins",
            source: "Google",
            date: "2 weeks ago",
            text: "Nizak Services completely transformed our office space. Their team is incredibly professional, thorough, and their use of eco-friendly products is a huge plus for our staff.",
            rating: 5
        },
        {
            name: "Michael R.",
            source: "Facebook",
            date: "1 month ago",
            text: "After our renovation, the dust was everywhere. Nizak's construction cleanup crew came in and made the place spotless within a day. Highly recommended for commercial cleaning!",
            rating: 5
        },
        {
            name: "Elena Thompson",
            source: "Yelp",
            date: "3 months ago",
            text: "I've tried a few residential cleaners in Scranton, but none match the meticulous attention to detail that Nizak provides. Excellent communication and trustworthy staff.",
            rating: 5
        },
        {
            name: "David Wright",
            source: "Google",
            date: "4 months ago",
            text: "Consistent, reliable, and thorough. We've been using them for our retail store for 2 years now and they never disappoint. The pink luxury touch is real - it feels premium!",
            rating: 5
        }
    ];

    return (
        <Section id="reviews" className="bg-light-section overflow-hidden">
            <div className="text-center mb-16 animate-in">
                <div className="inline-flex items-center gap-3 mb-6">
                    <span className="w-8 h-px border-t border-accent border-dashed block" />
                    <span className="text-xs font-bold text-accent uppercase tracking-widest">Client Testimonials</span>
                    <span className="w-8 h-px border-t border-accent border-dashed block" />
                </div>
                <h2 className="text-4xl md:text-5xl font-black font-heading tracking-tighter text-primary mb-6">
                    Words from our <span className="prestige-text text-accent font-normal italic">Satisfied</span> Clients
                </h2>
            </div>

            <div className="relative animate-in">
                {/* Embla Carousel Viewport */}
                <div className="overflow-hidden cursor-grab active:cursor-grabbing pb-12" ref={emblaRef}>
                    <div className="flex -ml-4">
                        {reviews.map((review, idx) => (
                            <div key={idx} className="flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.333%] pl-4">
                                <div className="bg-white rounded-3xl p-8 shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-gray-100 h-full flex flex-col hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(236,72,153,0.08)] transition-all duration-300">
                                    <div className="flex justify-between items-start mb-6">
                                        <div className="flex gap-1 text-accent">
                                            {[...Array(review.rating)].map((_, i) => (
                                                <Star key={i} className="w-5 h-5 fill-current" />
                                            ))}
                                        </div>
                                        <Quote className="w-8 h-8 text-light-section" />
                                    </div>
                                    <p className="text-dark-text/80 leading-relaxed font-medium mb-8 grow">
                                        "{review.text}"
                                    </p>
                                    <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-100">
                                        <div>
                                            <div className="font-bold text-primary font-heading">{review.name}</div>
                                            <div className="text-xs text-dark-text/50 font-medium">{review.date} on {review.source}</div>
                                        </div>
                                        {/* Placeholder for platform icon */}
                                        <div className="w-8 h-8 rounded-full bg-light-section flex items-center justify-center font-bold text-primary text-xs tracking-tighter">
                                            {review.source.charAt(0)}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Aggregate Stats */}
                <div className="mt-8 flex flex-col items-center justify-center gap-2">
                    <div className="flex gap-1 text-accent">
                        {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-current" />)}
                    </div>
                    <div className="text-dark-text font-bold text-lg">4.9 / 5.0 Average Rating</div>
                    <div className="text-sm text-dark-text/60">Based on 150+ verified reviews</div>
                </div>
            </div>
        </Section>
    );
};

export default Reviews;
