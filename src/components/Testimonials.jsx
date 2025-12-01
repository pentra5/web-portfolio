import React from 'react';
import { motion } from 'framer-motion';
import { useData } from '../context/DataContext';
import { Quote } from 'lucide-react';

const Testimonials = () => {
    const { testimonials } = useData();

    if (!testimonials || testimonials.length === 0) return null;

    return (
        <div className="container mx-auto px-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-center mb-16"
            >
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Client Stories</h2>
                <p className="text-slate-400 max-w-2xl mx-auto">
                    Don't just take our word for it. Here's what our partners have to say about working with us.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {testimonials.map((testimonial, index) => (
                    <motion.div
                        key={testimonial.id}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        className="bg-slate-950 p-8 rounded-2xl border border-slate-800 relative group hover:border-slate-700 transition-colors"
                    >
                        <Quote className="absolute top-8 right-8 text-slate-800 group-hover:text-cyan-500/20 transition-colors" size={40} />

                        <p className="text-slate-300 mb-8 leading-relaxed relative z-10">
                            "{testimonial.quote}"
                        </p>

                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-slate-800 overflow-hidden border border-slate-700">
                                {testimonial.image ? (
                                    <img src={testimonial.image} alt={testimonial.name} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-slate-500 font-bold">
                                        {testimonial.name.charAt(0)}
                                    </div>
                                )}
                            </div>
                            <div>
                                <h4 className="font-bold text-white">{testimonial.name}</h4>
                                <p className="text-sm text-cyan-400">{testimonial.role}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Testimonials;
