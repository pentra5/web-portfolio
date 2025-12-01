import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useData } from '../context/DataContext';
import { ExternalLink, Play, Zap, Layout, Video, ArrowRight } from 'lucide-react';
import ProjectModal from './ProjectModal';
import N8nSimulation from './N8nSimulation';

const PortfolioGrid = () => {
    const { projects } = useData();
    const [filter, setFilter] = useState('All');
    const [selectedProject, setSelectedProject] = useState(null);
    const [showAll, setShowAll] = useState(false);

    const categories = ['All', 'Web', 'Automation', 'Media'];

    const filteredProjects = useMemo(() => {
        let filtered = projects;
        if (filter !== 'All') {
            filtered = projects.filter(p => p.category === filter);
        }

        // If not showing all, filter by featured and limit per category
        if (!showAll) {
            // If filter is specific, just show featured of that category
            if (filter !== 'All') {
                return filtered.filter(p => p.featured);
            }

            // If All, show max 2 featured per category
            const web = projects.filter(p => p.category === 'Web' && p.featured).slice(0, 2);
            const auto = projects.filter(p => p.category === 'Automation' && p.featured).slice(0, 2);
            const media = projects.filter(p => p.category === 'Media' && p.featured).slice(0, 2);
            return [...web, ...auto, ...media].sort((a, b) => a.id - b.id);
        }

        return filtered;
    }, [projects, filter, showAll]);

    return (
        <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center mb-12">
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Selected Work</h2>
                    <p className="text-slate-400 max-w-xl">
                        A showcase of our best projects across web development, automation, and media production.
                    </p>
                </div>

                <div className="flex gap-2 mt-6 md:mt-0 bg-slate-900 p-1 rounded-lg border border-slate-800 overflow-x-auto max-w-full">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-4 py-2 rounded-md text-sm font-medium transition-all whitespace-nowrap ${filter === cat
                                    ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/25'
                                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <motion.div
                layout
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                <AnimatePresence>
                    {filteredProjects.map((project) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3 }}
                            key={project.id}
                            className={`group relative rounded-xl overflow-hidden border border-slate-800 bg-slate-900 hover:border-cyan-500/50 transition-colors ${project.category === 'Automation' ? 'md:col-span-2' : ''}`}
                        >
                            {/* Project Content */}
                            <div
                                className="aspect-video overflow-hidden cursor-pointer relative"
                                onClick={() => setSelectedProject(project)}
                            >
                                {project.category === 'Automation' ? (
                                    <div className="p-1 bg-slate-950 h-full">
                                        <N8nSimulation workflowData={project.workflowData} />
                                    </div>
                                ) : (
                                    <>
                                        {project.image ? (
                                            <img
                                                src={project.image}
                                                alt={project.title}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-slate-800 flex items-center justify-center">
                                                <span className="text-slate-600">No Image</span>
                                            </div>
                                        )}

                                        {/* Overlay */}
                                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4 backdrop-blur-sm">
                                            <span className="px-6 py-3 bg-cyan-500 text-white rounded-full font-bold transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-2">
                                                View Details <ArrowRight size={16} />
                                            </span>
                                        </div>
                                    </>
                                )}
                            </div>

                            <div className="p-6">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <span className="text-xs font-bold text-cyan-400 mb-2 block uppercase tracking-wider">
                                            {project.category}
                                        </span>
                                        <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                                            {project.title}
                                        </h3>
                                    </div>
                                    {project.category === 'Media' && <Video size={20} className="text-slate-500" />}
                                    {project.category === 'Web' && <Layout size={20} className="text-slate-500" />}
                                    {project.category === 'Automation' && <Zap size={20} className="text-slate-500" />}
                                </div>
                                <p className="text-slate-400 text-sm line-clamp-2">{project.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {!showAll && (
                <div className="mt-12 text-center">
                    <button
                        onClick={() => setShowAll(true)}
                        className="px-8 py-3 bg-slate-900 border border-slate-700 text-white rounded-full hover:bg-slate-800 hover:border-slate-500 transition-all font-medium"
                    >
                        View All Projects
                    </button>
                </div>
            )}
            {showAll && (
                <div className="mt-12 text-center">
                    <button
                        onClick={() => setShowAll(false)}
                        className="px-8 py-3 bg-slate-900 border border-slate-700 text-white rounded-full hover:bg-slate-800 hover:border-slate-500 transition-all font-medium"
                    >
                        Show Less
                    </button>
                </div>
            )}

            <ProjectModal
                isOpen={!!selectedProject}
                onClose={() => setSelectedProject(null)}
                project={selectedProject}
            />
        </div>
    );
};

export default PortfolioGrid;
