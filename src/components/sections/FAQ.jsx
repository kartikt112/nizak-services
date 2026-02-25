import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import Section from '../shared/Section';
import { cn } from '../../utils/cn';

const FAQ = () => {
    const [openIndex, setOpenIndex] = useState(0);

    const faqs = [
        {
            question: "Do you use eco-friendly cleaning products?",
            answer: "Yes! At Nizak Services, we are committed to using environmentally-friendly cleaning products and methods. We believe in doing our part to protect the planet and reduce our carbon footprint, while ensuring your space is safe and impeccably clean."
        },
        {
            question: "Are your cleaning professionals insured?",
            answer: "Absolutely. All of our cleaning staff are fully trained, background-checked, and insured. Your peace of mind and the security of your property are our top priorities."
        },
        {
            question: "What areas in Pennsylvania do you service?",
            answer: "We primarily service Scranton, PA, and the surrounding communities. However, depending on the scope of the project, we can travel further. Please contact us to confirm if we cover your exact location."
        },
        {
            question: "Do I need to be present during the cleaning?",
            answer: "No, you do not need to be present. Many of our commercial and residential clients provide us with access via a lockbox or key code. We perform our services meticulously and lock up securely when finished."
        },
        {
            question: "How do you handle post-construction cleaning?",
            answer: "Post-construction cleaning requires specialized equipment and techniques to remove fine dust, debris, and residue. Our team targets all surfaces, ensuring your new or renovated space is completely ready for occupancy."
        }
    ];

    return (
        <Section id="faq" className="overflow-hidden bg-light">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

                {/* Left Side: Text */}
                <div className="lg:col-span-5 animate-in">
                    <div className="inline-flex items-center gap-3 mb-6">
                        <span className="w-8 h-px bg-accent border-dashed block" />
                        <span className="text-xs font-bold text-accent uppercase tracking-widest px-4 py-1.5 rounded-full border border-accent/30 bg-accent/10">Got Questions?</span>
                    </div>

                    <h2 className="text-4xl md:text-5xl font-black font-heading tracking-tighter text-primary mb-6 leading-tight">
                        Frequently Asked <br />
                        <span className="prestige-text text-accent font-normal italic">Questions</span>
                    </h2>

                    <p className="text-dark-text/70 text-lg mb-8">
                        Choosing the right cleaning service is an important decision. We've compiled answers to our most common inquiries to help you make an informed choice.
                    </p>

                    <div className="p-8 rounded-3xl bg-primary text-white relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-accent/20 rounded-full blur-[40px] pointer-events-none" />
                        <h4 className="text-xl font-bold font-heading mb-2 relative z-10">Still have questions?</h4>
                        <p className="text-white/70 text-sm mb-6 relative z-10">Our team is ready to provide precise answers tailored to your unique facility or home.</p>
                        <a href="tel:5708007969" className="inline-block bg-accent text-white font-bold py-3 px-6 rounded-full text-sm hover:bg-white hover:text-primary transition-colors relative z-10">
                            Call (570) 800-7969
                        </a>
                    </div>
                </div>

                {/* Right Side: Accordion */}
                <div className="lg:col-span-7 animate-in">
                    <div className="space-y-4">
                        {faqs.map((faq, index) => {
                            const isOpen = openIndex === index;
                            return (
                                <div
                                    key={index}
                                    className={cn(
                                        "border border-gray-200 rounded-2xl overflow-hidden transition-all duration-300",
                                        isOpen ? "bg-white shadow-[0_15px_40px_rgba(0,0,0,0.06)] border-accent/20" : "bg-white hover:bg-gray-50"
                                    )}
                                >
                                    <button
                                        onClick={() => setOpenIndex(isOpen ? -1 : index)}
                                        className="w-full text-left px-6 py-5 md:px-8 md:py-6 flex items-center justify-between gap-4"
                                    >
                                        <span className={cn(
                                            "font-bold font-heading text-lg transition-colors",
                                            isOpen ? "text-accent" : "text-primary"
                                        )}>
                                            {faq.question}
                                        </span>
                                        <div className={cn(
                                            "w-8 h-8 rounded-full flex shrink-0 items-center justify-center transition-colors duration-300",
                                            isOpen ? "bg-accent text-white" : "bg-gray-100 text-primary"
                                        )}>
                                            {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                                        </div>
                                    </button>

                                    <div
                                        className="overflow-hidden transition-all duration-300 ease-in-out"
                                        style={{ maxHeight: isOpen ? '400px' : '0' }}
                                    >
                                        <div className="px-6 pb-6 md:px-8 md:pb-8 text-dark-text/70 leading-relaxed text-sm md:text-base border-t border-gray-100 mt-2 pt-4">
                                            {faq.answer}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </Section>
    );
};

export default FAQ;
