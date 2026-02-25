import React, { useEffect, useRef, useState } from 'react';
import { X, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
// Using standard react hooks for simplicity
import gsap from 'gsap';
import { cn } from '../../utils/cn';

const GlobalPopup = ({ isOpen, onClose }) => {
    const overlayRef = useRef(null);
    const modalRef = useRef(null);
    const [formState, setFormState] = useState('idle'); // idle, submitting, success, error
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        service: '',
        message: ''
    });

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            // Enter animation
            gsap.to(overlayRef.current, { opacity: 1, duration: 0.3, display: 'flex' });
            gsap.fromTo(modalRef.current,
                { scale: 0.9, opacity: 0, y: 20 },
                { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: 'back.out(1.5)', delay: 0.1 }
            );
        } else if (overlayRef.current) {
            document.body.style.overflow = '';
            // Exit animation
            gsap.to(modalRef.current, { scale: 0.95, opacity: 0, y: 10, duration: 0.2 });
            gsap.to(overlayRef.current, { opacity: 0, duration: 0.3, display: 'none', delay: 0.1 });

            // Reset form after close
            setTimeout(() => {
                setFormState('idle');
                setFormData({ name: '', phone: '', email: '', service: '', message: '' });
            }, 400);
        }

        return () => {
            document.body.style.overflow = '';
        };
    }, [isOpen]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setFormState('submitting');

        // Simulate API call
        setTimeout(() => {
            setFormState('success');
        }, 1500);
    };

    const handleChange = (e) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    return (
        <div
            ref={overlayRef}
            className="fixed inset-0 z-[100] bg-primary/80 backdrop-blur-sm p-4 hidden items-center justify-center opacity-0"
            onClick={(e) => {
                if (e.target === overlayRef.current) onClose();
            }}
        >
            <div
                ref={modalRef}
                className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden flex flex-col relative"
            >
                {/* Header Ribbon */}
                <div className="bg-primary px-6 py-5 border-b-4 border-accent relative overflow-hidden">
                    <div className="absolute inset-0 noise-overlay opacity-10 mix-blend-overlay"></div>
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors p-1"
                    >
                        <X className="w-6 h-6" />
                    </button>
                    <h3 className="text-2xl font-bold font-heading text-white tracking-tight flex items-center gap-2 relative z-10">
                        <Sparkles className="w-5 h-5 text-accent" />
                        Get Your Free Quote
                    </h3>
                    <p className="text-white/70 text-sm mt-1 mb-0 relative z-10">Fast, accurate estimates for your space.</p>
                </div>

                {/* Form Body */}
                <div className="p-6 md:p-8 bg-light">
                    {formState === 'success' ? (
                        <div className="py-8 flex flex-col items-center justify-center text-center animate-in">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                                <CheckCircle2 className="w-8 h-8 text-green-500" />
                            </div>
                            <h4 className="text-2xl font-bold text-primary mb-2">Quote Requested!</h4>
                            <p className="text-dark-text/70 mb-6 font-medium">
                                Thank you, {formData.name || 'there'}! We've received your details and will be in touch shortly to discuss your cleaning needs.
                            </p>
                            <button
                                onClick={onClose}
                                className="bg-primary text-white font-bold py-3 px-8 rounded-full hover:bg-primary-light transition-colors"
                            >
                                Close Window
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-primary uppercase tracking-wider">Full Name *</label>
                                    <input
                                        required type="text" name="name" value={formData.name} onChange={handleChange}
                                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-primary"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold text-primary uppercase tracking-wider">Phone *</label>
                                    <input
                                        required type="tel" name="phone" value={formData.phone} onChange={handleChange}
                                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-primary"
                                        placeholder="(555) 123-4567"
                                    />
                                </div>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold text-primary uppercase tracking-wider">Email Address</label>
                                <input
                                    type="email" name="email" value={formData.email} onChange={handleChange}
                                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-primary"
                                    placeholder="john@example.com"
                                />
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold text-primary uppercase tracking-wider">Service Needed *</label>
                                <select
                                    required name="service" value={formData.service} onChange={handleChange}
                                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-primary appearance-none"
                                >
                                    <option value="" disabled>Select a service...</option>
                                    <option value="commercial">Commercial Cleaning</option>
                                    <option value="construction">Construction Cleaning</option>
                                    <option value="residential">Residential Cleaning</option>
                                    <option value="other">Other / Not Sure</option>
                                </select>
                            </div>

                            <div className="space-y-1">
                                <label className="text-xs font-bold text-primary uppercase tracking-wider">Message (Optional)</label>
                                <textarea
                                    name="message" value={formData.message} onChange={handleChange} rows="3"
                                    className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all text-primary resize-none"
                                    placeholder="Tell us a bit about your space..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={formState === 'submitting'}
                                className="w-full bg-accent hover:bg-accent-hover text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-accent/40 flex justify-center items-center gap-2 transform active:scale-[0.98]"
                            >
                                {formState === 'submitting' ? (
                                    <><Loader2 className="w-5 h-5 animate-spin" /> Sending Request...</>
                                ) : (
                                    'Request Free Quote'
                                )}
                            </button>

                            <p className="text-center text-xs text-gray-500 font-medium">
                                🔒 Your information is secure. No spam.
                            </p>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default GlobalPopup;
