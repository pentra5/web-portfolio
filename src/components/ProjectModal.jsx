import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Maximize2 } from 'lucide-react';

const ProjectModal = ({ isOpen, onClose, project }) => {
    if (!project) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="bg-slate-900 w-full max-w-6xl max-h-[90vh] rounded-2xl overflow-hidden border border-slate-700 shadow-2xl flex flex-col"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* Header */}
                        <div className="flex items-center justify-between p-4 border-b border-slate-800 bg-slate-900/50">
                            <h3 className="text-xl font-bold text-white">{project.title}</h3>
                            <div className="flex items-center gap-2">
                                {project.link && (
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="p-2 text-slate-400 hover:text-cyan-400 transition-colors"
                                        title="Open in new tab"
                                    >
                                        <ExternalLink size={20} />
                                    </a>
                                )}
                                <button
                                    onClick={onClose}
                                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-hidden bg-black relative">
                            {project.category === 'Web' && (
                                <div className="w-full h-full bg-white">
                                    <iframe
                                        src={project.previewUrl || project.link}
                                        title={project.title}
                                        className="w-full h-full border-0"
                                        sandbox="allow-scripts allow-same-origin"
                                    />
                                    {!project.previewUrl && !project.link && (
                                        <div className="flex items-center justify-center h-full text-slate-900">
                                            <p>No preview URL available</p>
                                        </div>
                                    )}
                                </div>
                            )}

                            {project.category === 'Media' && (
                                <div className="w-full h-full flex items-center justify-center">
                                    {/* Placeholder for video player - replacing with image for now if no video url */}
                                    {project.videoUrl ? (
                                        <video controls className="max-w-full max-h-full" src={project.videoUrl} />
                                    ) : (
                                        <img src={project.image} alt={project.title} className="max-w-full max-h-full object-contain" />
                                    )}
                                </div>
                            )}

                            {project.category === 'Automation' && (
                                <div className="w-full h-full bg-slate-900 p-8 overflow-y-auto">
                                    <div className="text-center mb-8">
                                        <h4 className="text-xl font-bold text-white mb-2">Workflow Overview</h4>
                                        <p className="text-slate-400">Interactive simulation available in the grid view.</p>
                                    </div>

                                    <div className="grid grid-cols-3 gap-4 text-center mb-8 max-w-2xl mx-auto">
                                        <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                                            <div className="text-3xl font-bold text-cyan-400 mb-1">
                                                {project.workflowData?.nodes?.length || 0}
                                            </div>
                                            <div className="text-xs text-slate-500 uppercase tracking-wider">Nodes</div>
                                        </div>
                                        <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                                            <div className="text-3xl font-bold text-cyan-400 mb-1">
                                                {Object.keys(project.workflowData?.connections || {}).length || 0}
                                            </div>
                                            <div className="text-xs text-slate-500 uppercase tracking-wider">Connections</div>
                                        </div>
                                        <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                                            <div className="text-3xl font-bold text-cyan-400 mb-1">24/7</div>
                                            <div className="text-xs text-slate-500 uppercase tracking-wider">Uptime</div>
                                        </div>
                                    </div>

                                    {project.optionalLinks && project.optionalLinks.length > 0 && (
                                        <div className="max-w-2xl mx-auto">
                                            <h5 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4 text-center">External Resources</h5>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                {project.optionalLinks.map((link, i) => (
                                                    <a
                                                        key={i}
                                                        href={link.url}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="px-4 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-lg border border-slate-700 transition-all flex items-center justify-center gap-2 hover:border-cyan-500/50 group"
                                                    >
                                                        <ExternalLink size={16} className="text-cyan-400 group-hover:scale-110 transition-transform" />
                                                        <span className="font-medium">{link.label}</span>
                                                    </a>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* Footer */}
                        <div className="p-6 border-t border-slate-800 bg-slate-900">
                            <p className="text-slate-300">{project.desc}</p>
                            <div className="mt-4 flex gap-2">
                                {/* Tech stack tags could go here */}
                                <span className="text-xs font-mono text-slate-500">{project.category}</span>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default ProjectModal;
