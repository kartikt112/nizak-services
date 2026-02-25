import React, { useState, useEffect } from 'react';
import UtilityBar from './components/layout/UtilityBar';
import NavBar from './components/layout/NavBar';
import Hero from './components/sections/Hero';
import TrustTicker from './components/sections/TrustTicker';
import About from './components/sections/About';
import Services from './components/sections/Services';
import WhyChooseUs from './components/sections/WhyChooseUs';
import Reviews from './components/sections/Reviews';
import Gallery from './components/sections/Gallery';
import FAQ from './components/sections/FAQ';
import ServiceAreas from './components/sections/ServiceAreas';
import Footer from './components/layout/Footer';
import GlobalPopup from './components/shared/GlobalPopup';
import { PhoneCall, MessageSquareQuote } from 'lucide-react';

function App() {
    const [isPopupOpen, setIsPopupOpen] = useState(false);
    const [showStickyCTA, setShowStickyCTA] = useState(false);

    useEffect(() => {
        // Show sticky CTA after scrolling past hero
        const handleScroll = () => {
            setShowStickyCTA(window.scrollY > 400);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="relative font-sans text-dark-text bg-light min-h-screen selection:bg-accent selection:text-white flex flex-col">
            <UtilityBar />
            <NavBar onOpenPopup={() => setIsPopupOpen(true)} />

            <main className="flex-grow">
                <Hero onOpenPopup={() => setIsPopupOpen(true)} />
                <Reviews />
                <TrustTicker dark={true} />
                <About />
                <Services />
                <WhyChooseUs onOpenPopup={() => setIsPopupOpen(true)} />
                <TrustTicker dark={false} reversed={true} />
                <Gallery />
                <FAQ />
                <ServiceAreas />
            </main>

            <Footer />

            <GlobalPopup isOpen={isPopupOpen} onClose={() => setIsPopupOpen(false)} />

            {/* Mobile Sticky CTA Bar */}
            <div className={`fixed bottom-0 left-0 w-full z-50 lg:hidden transition-transform duration-300 ${showStickyCTA ? 'translate-y-0' : 'translate-y-full'}`}>
                <div className="flex h-14 bg-primary shadow-[0_-10px_30px_rgba(0,0,0,0.1)]">
                    <a
                        href="tel:5708007969"
                        className="flex-1 flex items-center justify-center gap-2 bg-primary text-white font-bold text-sm tracking-wide border-t-2 border-primary"
                    >
                        <PhoneCall className="w-5 h-5 text-accent" />
                        CALL NOW
                    </a>
                    <button
                        onClick={() => setIsPopupOpen(true)}
                        className="flex-1 flex items-center justify-center gap-2 bg-accent text-white font-bold text-sm tracking-wide border-t-2 border-accent"
                    >
                        <MessageSquareQuote className="w-5 h-5" />
                        FREE QUOTE
                    </button>
                </div>
            </div>
        </div>
    );
}

export default App;
