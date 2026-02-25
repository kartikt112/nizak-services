import React from 'react';
import { Phone, Mail, Clock, Facebook, Instagram } from 'lucide-react';

const UtilityBar = () => {
    return (
        <div className="bg-primary-darkest text-light/80 py-2 px-4 text-xs md:text-sm hidden md:block border-b border-light/5">
            <div className="max-w-7xl mx-auto flex justify-between items-center">

                {/* Left: Contact Info */}
                <div className="flex items-center gap-6">
                    <a href="tel:5708007969" className="flex items-center gap-2 hover:text-accent transition-colors font-medium">
                        <Phone className="w-4 h-4 text-accent" />
                        (570) 800-7969
                    </a>
                    <span className="opacity-40">|</span>
                    <div className="flex items-center gap-2 font-medium">
                        <Clock className="w-4 h-4 text-accent" />
                        Mon-Fri: 9:00 AM - 5:00 PM
                    </div>
                </div>

                {/* Center: Trust Statement */}
                <div className="hidden lg:block font-mono text-xs tracking-wider uppercase text-light/60">
                    <span className="text-accent mr-2">★</span>
                    Trusted Cleaning Experts in Scranton, PA
                    <span className="text-accent ml-2">★</span>
                </div>

                {/* Right: Social & Extras */}
                <div className="flex items-center gap-4">
                    <a href="#" className="hover:text-accent transition-colors">
                        <Facebook className="w-4 h-4" />
                    </a>
                    <a href="#" className="hover:text-accent transition-colors">
                        <Instagram className="w-4 h-4" />
                    </a>
                </div>

            </div>
        </div>
    );
};

export default UtilityBar;
