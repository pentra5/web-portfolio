import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Plus, Trash2, Edit2, X, Save, Upload, Sparkles, Loader2, Settings, Check } from 'lucide-react';
import JsonEditor from '../../components/ui/JsonEditor';
import { analyzeWorkflow } from '../../utils/workflowAnalyzer';
import { analyzeWorkflowWithAI } from '../../utils/geminiAnalyzer';

const PortfolioManager = () => {
    const { projects, addProject, updateProject, deleteProject, siteSettings, categories, addCategory, deleteCategory } = useData();
    const [isEditing, setIsEditing] = useState(false);
    const [currentProject, setCurrentProject] = useState(null);
    const [workflowAnalysis, setWorkflowAnalysis] = useState(null);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [analysisError, setAnalysisError] = useState(null);

    // Category Management State
    const [activeTab, setActiveTab] = useState('All');
    const [isManageCategories, setIsManageCategories] = useState(false);
    const [newCategory, setNewCategory] = useState('');

    const initialFormState = {
        title: '',
        category: 'Web',
        image: '',
        desc: '',
        link: '',
        previewUrl: '',
        videoUrl: '',
        workflowData: '',
        optionalLinks: [],
        featured: false
    };

    const [formData, setFormData] = useState(initialFormState);

    const handleEdit = (project) => {
        setCurrentProject(project);
        setFormData({
            ...project,
            workflowData: typeof project.workflowData === 'string' ? project.workflowData : JSON.stringify(project.workflowData, null, 2),
            optionalLinks: project.optionalLinks || []
        });
        setIsEditing(true);
        setWorkflowAnalysis(null);
        setAnalysisError(null);
    };

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this project?')) {
            deleteProject(id);
        }
    };

    const toggleFeatured = (project) => {
        updateProject(project.id, { ...project, featured: !project.featured });
    };

    const handleAddCategory = (e) => {
        e.preventDefault();
        if (newCategory.trim()) {
            addCategory(newCategory.trim());
            setNewCategory('');
        }
    };

    const handleDeleteCategory = (category) => {
        if (window.confirm(`Delete category "${category}"?`)) {
            deleteCategory(category);
            if (activeTab === category) setActiveTab('All');
            // Reset form category if it was the deleted one
            if (formData.category === category) {
                setFormData(prev => ({ ...prev, category: categories[0] || '' }));
            }
        }
    };

    const addOptionalLink = () => {
        setFormData(prev => ({
            ...prev,
            optionalLinks: [...prev.optionalLinks, { label: '', url: '' }]
        }));
    };

    const removeOptionalLink = (index) => {
        setFormData(prev => ({
            ...prev,
            optionalLinks: prev.optionalLinks.filter((_, i) => i !== index)
        }));
    };

    const updateOptionalLink = (index, field, value) => {
        const newLinks = [...formData.optionalLinks];
        newLinks[index][field] = value;
        setFormData(prev => ({ ...prev, optionalLinks: newLinks }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const projectData = { ...formData };

        if (formData.category === 'Automation' && formData.workflowData) {
            try {
                projectData.workflowData = JSON.parse(formData.workflowData);
            } catch (err) {
                alert('Invalid JSON in workflow data');
                return;
            }
        }

        if (currentProject) {
            updateProject(currentProject.id, projectData);
        } else {
            addProject(projectData);
        }

        setIsEditing(false);
        setCurrentProject(null);
        setFormData(initialFormState);
        setWorkflowAnalysis(null);
        setAnalysisError(null);
    };

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const jsonText = e.target.result;
                setFormData(prev => ({ ...prev, workflowData: jsonText }));
                analyzeWorkflowData(jsonText);
            };
            reader.readAsText(file);
        }
    };

    const analyzeWorkflowData = async (jsonText) => {
        setAnalysisError(null);

        try {
            const parsed = JSON.parse(jsonText);

            // Try AI analysis first if API key is available
            if (siteSettings?.geminiApiKey) {
                setIsAnalyzing(true);
                try {
                    const aiAnalysis = await analyzeWorkflowWithAI(parsed, siteSettings.geminiApiKey);
                    setWorkflowAnalysis({
                        ...aiAnalysis,
                        isAI: true
                    });

                    // Auto-fill description if empty
                    if (!formData.desc || formData.desc === '') {
                        setFormData(prev => ({
                            ...prev,
                            desc: aiAnalysis.summary
                        }));
                    }
                } catch (aiError) {
                    console.error('AI analysis failed, falling back to local:', aiError);
                    setAnalysisError('AI analysis failed. Using local analyzer.');

                    // Fallback to local analyzer
                    const localAnalysis = analyzeWorkflow(parsed);
                    setWorkflowAnalysis({
                        ...localAnalysis,
                        isAI: false
                    });

                    if (!formData.desc || formData.desc === '') {
                        setFormData(prev => ({
                            ...prev,
                            desc: localAnalysis.summary
                        }));
                    }
                } finally {
                    setIsAnalyzing(false);
                }
            } else {
                // Use local analyzer if no API key
                const localAnalysis = analyzeWorkflow(parsed);
                setWorkflowAnalysis({
                    ...localAnalysis,
                    isAI: false
                });

                if (!formData.desc || formData.desc === '') {
                    setFormData(prev => ({
                        ...prev,
                        desc: localAnalysis.summary
                    }));
                }
            }
        } catch (err) {
            console.error('Failed to analyze workflow:', err);
            setAnalysisError('Invalid JSON format');
            setWorkflowAnalysis(null);
        }
    };

    const handleJsonChange = (value) => {
        setFormData(prev => ({ ...prev, workflowData: value }));

        // Debounce analysis
        if (window.analysisTimeout) {
            clearTimeout(window.analysisTimeout);
        }

        window.analysisTimeout = setTimeout(() => {
            analyzeWorkflowData(value);
        }, 1000);
    };

    const applyAnalysisToDescription = () => {
        if (workflowAnalysis) {
            setFormData(prev => ({
                ...prev,
                desc: workflowAnalysis.summary
            }));
        }
    };

    const filteredProjects = activeTab === 'All'
        ? projects
        : projects.filter(p => p.category === activeTab);

    return (
        <div>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-white">Portfolio Manager</h2>
                    <p className="text-slate-400 text-sm">Manage your projects and categories</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setIsManageCategories(!isManageCategories)}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${isManageCategories ? 'bg-slate-800 text-white' : 'bg-slate-900 text-slate-400 hover:text-white'}`}
                    >
                        <Settings size={18} /> Categories
                    </button>
                    <button
                        onClick={() => {
                            setIsEditing(true);
                            setCurrentProject(null);
                            setFormData(initialFormState);
                        }}
                        className="flex items-center gap-2 px-4 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg transition-colors shadow-lg shadow-cyan-500/20"
                    >
                        <Plus size={20} /> Add Project
                    </button>
                </div>
            </div>

            {/* Category Manager */}
            {isManageCategories && (
                <div className="mb-8 bg-slate-900 p-6 rounded-xl border border-slate-800 animate-in slide-in-from-top-4">
                    <h3 className="text-lg font-bold text-white mb-4">Manage Categories</h3>
                    <div className="flex flex-wrap gap-3 mb-4">
                        {categories.map(cat => (
                            <div key={cat} className="flex items-center gap-2 px-3 py-1.5 bg-slate-800 rounded-lg border border-slate-700">
                                <span className="text-white">{cat}</span>
                                {['Web', 'Automation', 'Media'].includes(cat) ? null : (
                                    <button onClick={() => handleDeleteCategory(cat)} className="text-slate-500 hover:text-red-400">
                                        <X size={14} />
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                    <form onSubmit={handleAddCategory} className="flex gap-2">
                        <input
                            type="text"
                            value={newCategory}
                            onChange={(e) => setNewCategory(e.target.value)}
                            placeholder="New category name..."
                            className="bg-slate-950 border border-slate-800 rounded-lg px-4 py-2 text-white focus:border-cyan-500 outline-none"
                        />
                        <button type="submit" className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors">
                            Add
                        </button>
                    </form>
                </div>
            )}

            {/* Category Tabs */}
            <div className="flex overflow-x-auto gap-2 mb-6 pb-2 scrollbar-hide">
                <button
                    onClick={() => setActiveTab('All')}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${activeTab === 'All'
                            ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/25'
                            : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
                        }`}
                >
                    All Projects
                </button>
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveTab(cat)}
                        className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${activeTab === cat
                                ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/25'
                                : 'bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Project List */}
            <div className="grid grid-cols-1 gap-4">
                {filteredProjects.length === 0 ? (
                    <div className="text-center py-12 text-slate-500 bg-slate-900/50 rounded-xl border border-slate-800 border-dashed">
                        No projects found in this category.
                    </div>
                ) : (
                    filteredProjects.map((project) => (
                        <div key={project.id} className="bg-slate-900 p-4 rounded-xl border border-slate-800 flex items-center justify-between group hover:border-slate-700 transition-all">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 rounded-lg bg-slate-950 overflow-hidden flex items-center justify-center border border-slate-800">
                                    {project.image ? (
                                        <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                                    ) : (
                                        <span className="text-xs text-slate-600">{project.category}</span>
                                    )}
                                </div>
                                <div>
                                    <h3 className="font-bold text-white text-lg">{project.title}</h3>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className="text-xs font-medium text-cyan-400 bg-cyan-950/30 px-2 py-0.5 rounded border border-cyan-900/50">
                                            {project.category}
                                        </span>
                                        {project.featured && (
                                            <span className="text-xs font-medium text-emerald-400 bg-emerald-950/30 px-2 py-0.5 rounded border border-emerald-900/50 flex items-center gap-1">
                                                <Sparkles size={10} /> Featured
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-6">
                                {/* Dashboard Switch */}
                                <div className="flex flex-col items-end gap-1">
                                    <label className="relative inline-flex items-center cursor-pointer">
                                        <input
                                            type="checkbox"
                                            className="sr-only peer"
                                            checked={project.featured || false}
                                            onChange={() => toggleFeatured(project)}
                                        />
                                        <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-cyan-500/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                                    </label>
                                    <span className="text-[10px] text-slate-500 font-medium uppercase tracking-wider">
                                        Dashboard
                                    </span>
                                </div>

                                <div className="flex items-center gap-2 border-l border-slate-800 pl-6">
                                    <button
                                        onClick={() => handleEdit(project)}
                                        className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                                        title="Edit Project"
                                    >
                                        <Edit2 size={18} />
                                    </button>
                                    <button
                                        onClick={() => handleDelete(project.id)}
                                        className="p-2 text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                                        title="Delete Project"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Edit Modal */}
            {isEditing && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
                    <div className="bg-slate-900 w-full max-w-2xl rounded-2xl border border-slate-800 shadow-2xl p-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-white">
                                {currentProject ? 'Edit Project' : 'New Project'}
                            </h3>
                            <button
                                onClick={() => setIsEditing(false)}
                                className="text-slate-400 hover:text-white"
                            >
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Title</label>
                                    <input
                                        type="text"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-cyan-500 outline-none"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Category</label>
                                    <select
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-cyan-500 outline-none"
                                    >
                                        {categories.map(cat => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Featured Switch in Form (Optional, since we have it in list) */}
                            <div className="flex items-center justify-between bg-slate-950 p-3 rounded-lg border border-slate-800">
                                <div>
                                    <span className="text-sm font-medium text-white block">Featured Project</span>
                                    <span className="text-xs text-slate-500">Show this project on the main dashboard</span>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input
                                        type="checkbox"
                                        className="sr-only peer"
                                        checked={formData.featured || false}
                                        onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                                    />
                                    <div className="w-11 h-6 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-cyan-500/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-cyan-500"></div>
                                </label>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-400 mb-1">Description</label>
                                <textarea
                                    value={formData.desc}
                                    onChange={(e) => setFormData({ ...formData, desc: e.target.value })}
                                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-cyan-500 outline-none"
                                    rows="3"
                                    required
                                />
                            </div>

                            {formData.category === 'Automation' && (
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4">
                                        <label className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg cursor-pointer transition-colors text-sm">
                                            <Upload size={16} /> Upload JSON File
                                            <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
                                        </label>
                                        <span className="text-xs text-slate-500">or paste below</span>
                                    </div>
                                    <JsonEditor
                                        value={formData.workflowData}
                                        onChange={handleJsonChange}
                                    />

                                    {/* Loading State */}
                                    {isAnalyzing && (
                                        <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4 flex items-center gap-3">
                                            <Loader2 className="animate-spin text-cyan-400" size={20} />
                                            <span className="text-sm text-cyan-400">Analyzing workflow with AI...</span>
                                        </div>
                                    )}

                                    {/* Error State */}
                                    {analysisError && (
                                        <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-3">
                                            <span className="text-xs text-yellow-400">{analysisError}</span>
                                        </div>
                                    )}

                                    {/* AI Workflow Analysis */}
                                    {!isAnalyzing && workflowAnalysis && (
                                        <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-lg p-4">
                                            <div className="flex items-center justify-between mb-3">
                                                <h4 className="text-sm font-bold text-cyan-400 flex items-center gap-2">
                                                    {workflowAnalysis.isAI ? (
                                                        <>
                                                            <Sparkles size={16} className="text-cyan-400" />
                                                            AI Workflow Analysis
                                                            <span className="text-xs px-2 py-0.5 bg-cyan-500/20 text-cyan-300 rounded-full">Gemini</span>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <span className="w-1 h-1 bg-cyan-400 rounded-full animate-pulse"></span>
                                                            Local Analysis
                                                            <span className="text-xs px-2 py-0.5 bg-slate-700 text-slate-400 rounded-full">Basic</span>
                                                        </>
                                                    )}
                                                </h4>
                                                <button
                                                    type="button"
                                                    onClick={applyAnalysisToDescription}
                                                    className="text-xs px-3 py-1 bg-cyan-500 hover:bg-cyan-600 text-white rounded transition-colors"
                                                >
                                                    Use as Description
                                                </button>
                                            </div>

                                            {!siteSettings?.geminiApiKey && (
                                                <div className="mb-3 p-2 bg-slate-900/50 rounded border border-slate-700">
                                                    <p className="text-xs text-slate-400">
                                                        💡 <span className="font-medium">Pro Tip:</span> Add your Google Gemini API key in{' '}
                                                        <a href="/admin/settings" className="text-cyan-400 hover:underline">Settings</a>
                                                        {' '}for smarter AI-powered analysis!
                                                    </p>
                                                </div>
                                            )}

                                            <div className="space-y-2 text-sm">
                                                <div>
                                                    <span className="text-slate-500 font-medium">Summary:</span>
                                                    <p className="text-slate-300 mt-1">{workflowAnalysis.summary}</p>
                                                </div>

                                                <div className="grid grid-cols-3 gap-2 mt-3">
                                                    <div className="bg-slate-900/50 rounded p-2 text-center">
                                                        <div className="text-lg font-bold text-cyan-400">{workflowAnalysis.nodeCount}</div>
                                                        <div className="text-xs text-slate-500">Nodes</div>
                                                    </div>
                                                    <div className="bg-slate-900/50 rounded p-2 text-center">
                                                        <div className="text-lg font-bold text-cyan-400">{workflowAnalysis.connectionCount}</div>
                                                        <div className="text-xs text-slate-500">Connections</div>
                                                    </div>
                                                    <div className="bg-slate-900/50 rounded p-2 text-center">
                                                        <div className="text-lg font-bold text-cyan-400">{workflowAnalysis.complexity}</div>
                                                        <div className="text-xs text-slate-500">Complexity</div>
                                                    </div>
                                                </div>

                                                <div className="mt-3">
                                                    <span className="text-slate-500 font-medium">Capabilities:</span>
                                                    <ul className="mt-1 space-y-1">
                                                        {workflowAnalysis.capabilities.map((cap, i) => (
                                                            <li key={i} className="text-slate-300 text-xs flex items-center gap-2">
                                                                <span className="w-1 h-1 bg-cyan-400 rounded-full"></span>
                                                                {cap}
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>

                                                {workflowAnalysis.outputs.length > 0 && (
                                                    <div className="mt-3">
                                                        <span className="text-slate-500 font-medium">Outputs:</span>
                                                        <ul className="mt-1 space-y-1">
                                                            {workflowAnalysis.outputs.map((out, i) => (
                                                                <li key={i} className="text-slate-300 text-xs flex items-center gap-2">
                                                                    <span className="w-1 h-1 bg-emerald-400 rounded-full"></span>
                                                                    {out}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* Optional Links Section */}
                                    <div className="border-t border-slate-800 pt-4">
                                        <div className="flex justify-between items-center mb-2">
                                            <label className="block text-sm font-medium text-slate-400">External Links (Optional)</label>
                                            <button type="button" onClick={addOptionalLink} className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
                                                <Plus size={14} /> Add Link
                                            </button>
                                        </div>
                                        <div className="space-y-2">
                                            {formData.optionalLinks.map((link, index) => (
                                                <div key={index} className="flex gap-2">
                                                    <input
                                                        type="text"
                                                        placeholder="Label (e.g. Telegram)"
                                                        value={link.label}
                                                        onChange={(e) => updateOptionalLink(index, 'label', e.target.value)}
                                                        className="w-1/3 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white text-sm focus:border-cyan-500 outline-none"
                                                    />
                                                    <input
                                                        type="text"
                                                        placeholder="URL"
                                                        value={link.url}
                                                        onChange={(e) => updateOptionalLink(index, 'url', e.target.value)}
                                                        className="flex-1 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white text-sm focus:border-cyan-500 outline-none"
                                                    />
                                                    <button type="button" onClick={() => removeOptionalLink(index)} className="text-slate-500 hover:text-red-400">
                                                        <Trash2 size={16} />
                                                    </button>
                                                </div>
                                            ))}
                                            {formData.optionalLinks.length === 0 && (
                                                <p className="text-xs text-slate-600 italic">No external links added.</p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {formData.category !== 'Automation' && (
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Image URL</label>
                                    <input
                                        type="text"
                                        value={formData.image}
                                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-cyan-500 outline-none"
                                        placeholder="https://..."
                                    />
                                </div>
                            )}

                            {formData.category === 'Web' && (
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-400 mb-1">Project Link</label>
                                        <input
                                            type="text"
                                            value={formData.link}
                                            onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                                            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-cyan-500 outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-400 mb-1">Preview URL (Iframe)</label>
                                        <input
                                            type="text"
                                            value={formData.previewUrl}
                                            onChange={(e) => setFormData({ ...formData, previewUrl: e.target.value })}
                                            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-cyan-500 outline-none"
                                        />
                                    </div>
                                </div>
                            )}

                            {formData.category === 'Media' && (
                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Video URL</label>
                                    <input
                                        type="text"
                                        value={formData.videoUrl}
                                        onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-cyan-500 outline-none"
                                    />
                                </div>
                            )}

                            <div className="flex justify-end gap-3 mt-6">
                                <button
                                    type="button"
                                    onClick={() => setIsEditing(false)}
                                    className="px-4 py-2 text-slate-400 hover:text-white"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex items-center gap-2 px-6 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg transition-colors"
                                >
                                    <Save size={18} /> Save Project
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PortfolioManager;
