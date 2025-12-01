import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, User } from 'lucide-react';
import { useData } from '../context/DataContext';

const Team = () => {
    const { team } = useData();

    return (
        <section id="team" className="py-24 bg-slate-950 relative overflow-hidden">
            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4">The Collective</h2>
                    <p className="text-slate-400 max-w-2xl mx-auto">
                        Three experts, one unified vision. We combine our diverse skills to deliver complete digital solutions.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {team.map((member, index) => (
                        <motion.div
                            key={member.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            className="group relative p-1 rounded-2xl bg-gradient-to-b from-slate-800 to-slate-900 hover:from-slate-700 hover:to-slate-800 transition-all duration-300"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-r ${member.color} opacity-0 group-hover:opacity-20 rounded-2xl transition-opacity duration-500 blur-xl`} />

                            <div className="relative h-full bg-slate-900 rounded-xl p-8 flex flex-col items-center text-center border border-slate-800 group-hover:border-slate-700 transition-colors">
                                <div className={`w-24 h-24 rounded-full bg-gradient-to-r ${member.color} p-1 mb-6`}>
                                    <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center">
                                        <User className="w-10 h-10 text-slate-400" />
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                                <span className={`text-sm font-medium bg-gradient-to-r ${member.color} bg-clip-text text-transparent mb-4`}>
                                    {member.role}
                                </span>

                                <p className="text-slate-400 text-sm mb-6 flex-grow">
                                    {member.bio}
                                </p>

                                <div className="flex flex-wrap justify-center gap-2 mb-6">
                                    {member.skills.map((skill, i) => (
                                        <span key={i} className="text-xs px-2 py-1 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                                            {skill}
                                        </span>
                                    ))}
                                </div>

                                <div className="flex gap-4">
                                    <a href="#" className="text-slate-500 hover:text-white transition-colors"><Github size={18} /></a>
                                    <a href="#" className="text-slate-500 hover:text-white transition-colors"><Linkedin size={18} /></a>
                                    <a href="#" className="text-slate-500 hover:text-white transition-colors"><Twitter size={18} /></a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Team;
