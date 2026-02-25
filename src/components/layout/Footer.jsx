import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-primary-darkest text-light/80 pt-20 pb-8 mt-auto rounded-t-[3rem] border-t border-accent/10 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"></div>
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/5 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand Col */}
                    <div className="space-y-6">
                        <div className="font-heading text-3xl font-black tracking-tight text-white uppercase">
                            Nizak <span className="text-accent">Services</span>
                        </div>
                        <p className="text-sm leading-relaxed text-light/60">
                            Your Premier Cleaning Solution in Scranton, PA. We provide exceptional cleaning services tailored to your unique needs, creating healthy environments for homes and businesses.
                        </p>
                        <div className="flex items-center gap-4 pt-2">
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-white transition-all">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-accent hover:text-white transition-all">
                                <Instagram className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-bold mb-6 font-heading tracking-wide uppercase text-sm">Quick Links</h4>
                        <ul className="space-y-4 text-sm font-medium">
                            <li><a href="#home" className="hover:text-accent transition-colors">Home</a></li>
                            <li><a href="#about" className="hover:text-accent transition-colors">About Us</a></li>
                            <li><a href="#reviews" className="hover:text-accent transition-colors">Client Reviews</a></li>
                            <li><a href="#areas" className="hover:text-accent transition-colors">Service Areas</a></li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="text-white font-bold mb-6 font-heading tracking-wide uppercase text-sm">Our Services</h4>
                        <ul className="space-y-4 text-sm font-medium">
                            <li><a href="#services" className="hover:text-accent transition-colors">Commercial Cleaning</a></li>
                            <li><a href="#services" className="hover:text-accent transition-colors">Construction Cleaning</a></li>
                            <li><a href="#services" className="hover:text-accent transition-colors">Residential Cleaning</a></li>
                            <li><a href="#services" className="hover:text-accent transition-colors">Eco-Friendly Solutions</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-white font-bold mb-6 font-heading tracking-wide uppercase text-sm">Contact Us</h4>
                        <ul className="space-y-4 text-sm">
                            <li>
                                <a href="tel:5708007969" className="flex items-start gap-3 hover:text-accent transition-colors group">
                                    <Phone className="w-5 h-5 text-accent mt-0.5 group-hover:scale-110 transition-transform" />
                                    <div>
                                        <div className="font-bold text-white mb-0.5">Call Us Today</div>
                                        <div className="opacity-80 font-mono">(570) 800-7969</div>
                                    </div>
                                </a>
                            </li>
                            <li>
                                <div className="flex items-start gap-3 group">
                                    <MapPin className="w-5 h-5 text-accent mt-0.5 transition-transform" />
                                    <div>
                                        <div className="font-bold text-white mb-0.5">Location</div>
                                        <div className="opacity-80">1102 Greenridge<br />Scranton, PA 18509</div>
                                    </div>
                                </div>
                            </li>
                            <li>
                                <div className="flex flex-col mt-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="relative flex h-3 w-3">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                            <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                                        </span>
                                        <span className="text-xs font-mono tracking-wider font-bold text-white uppercase">Accepting New Clients</span>
                                    </div>
                                    <div className="text-xs opacity-60">Open Today: 09:00 am – 05:00 pm</div>
                                </div>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-medium text-light/40">
                    <div>
                        Copyright © {new Date().getFullYear()} NIZAK Service - All Rights Reserved.
                    </div>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                    <div>
                        Made with ♥️ by <a href="#" className="text-accent hover:text-white transition-colors">PXL Kraft</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
