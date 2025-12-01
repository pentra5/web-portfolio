import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, Loader2, MessageCircle } from 'lucide-react';
import { useData } from '../context/DataContext';

const Contact = () => {
    const { addMessage, siteSettings } = useData();
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        addMessage(formData);
        setFormData({ name: '', email: '', message: '' });
        setStatus('Message sent successfully!');
        setTimeout(() => setStatus(''), 3000);
    };

    return (
        <section id="contact" className="py-24 bg-slate-950 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-cyan-900/20 rounded-full blur-3xl" />
                <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-900/20 rounded-full blur-3xl" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Let's Build Something Amazing Together</h2>
                        <p className="text-slate-400 mb-8 text-lg leading-relaxed">
                            Ready to transform your digital presence? Whether you need a stunning website, complex automation, or cinematic media, we're here to help.
                        </p>

                        <div className="space-y-6 mb-8">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-cyan-400 border border-slate-800">
                                    <Mail size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 font-medium">Email Us</p>
                                    <a href={`mailto:${siteSettings?.contactEmail}`} className="text-white font-bold hover:text-cyan-400 transition-colors">
                                        {siteSettings?.contactEmail}
                                    </a>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-cyan-400 border border-slate-800">
                                    <Phone size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 font-medium">Call Us</p>
                                    <a href={`tel:${siteSettings?.contactPhone}`} className="text-white font-bold hover:text-cyan-400 transition-colors">
                                        {siteSettings?.contactPhone}
                                    </a>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-cyan-400 border border-slate-800">
                                    <MapPin size={20} />
                                </div>
                                <div>
                                    <p className="text-sm text-slate-500 font-medium">Location</p>
                                    <p className="text-white font-bold">Jakarta, Indonesia</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            {siteSettings?.whatsappUrl && (
                                <a
                                    href={siteSettings.whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-6 py-3 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full font-bold transition-all shadow-lg shadow-green-500/20"
                                >
                                    <MessageCircle size={20} /> Chat on WhatsApp
                                </a>
                            )}
                            {siteSettings?.contactEmail && (
                                <a
                                    href={`mailto:${siteSettings.contactEmail}`}
                                    className="flex items-center gap-2 px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-full font-bold transition-all border border-slate-700"
                                >
                                    <Mail size={20} /> Send Email
                                </a>
                            )}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-2xl"
                    >
                        <h3 className="text-xl font-bold text-white mb-6">Send us a Message</h3>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:border-cyan-500 outline-none transition-colors"
                                    placeholder="Your Name"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Email</label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:border-cyan-500 outline-none transition-colors"
                                    placeholder="your@email.com"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Message</label>
                                <textarea
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white focus:border-cyan-500 outline-none transition-colors"
                                    rows="4"
                                    placeholder="Tell us about your project..."
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={status === 'sending' || status === 'success'}
                                className={`w-full py-4 rounded-lg font-bold flex items-center justify-center gap-2 transition-all ${status === 'success'
                                    ? 'bg-emerald-500 text-white'
                                    : 'bg-cyan-500 hover:bg-cyan-600 text-white shadow-lg shadow-cyan-500/25'
                                    }`}
                            >
                                {status === 'sending' ? (
                                    <Loader2 className="animate-spin" />
                                ) : status === 'success' ? (
                                    'Message Sent!'
                                ) : (
                                    <>Send Message <Send size={18} /></>
                                )}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
