import React, { useState, useEffect } from 'react';
import { useData } from '../../context/DataContext';
import { Save, Globe, Mail, Phone, Instagram, Linkedin, Github } from 'lucide-react';

const Settings = () => {
    const { siteSettings, updateSiteSettings } = useData();
    const [formData, setFormData] = useState(siteSettings);
    const [isSaved, setIsSaved] = useState(false);

    useEffect(() => {
        setFormData(siteSettings);
    }, [siteSettings]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        updateSiteSettings(formData);
        setIsSaved(true);
        setTimeout(() => setIsSaved(false), 2000);
    };

    return (
        <div>
            <h2 className="text-2xl font-bold text-white mb-8">Site Settings</h2>

            <form onSubmit={handleSubmit} className="max-w-2xl space-y-6">
                {/* General Info */}
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <Globe size={20} className="text-cyan-400" /> General Information
                    </h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">App Name / Brand</label>
                            <input
                                type="text"
                                name="appName"
                                value={formData.appName}
                                onChange={handleChange}
                                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-cyan-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">Logo URL</label>
                            <input
                                type="text"
                                name="logoUrl"
                                value={formData.logoUrl}
                                onChange={handleChange}
                                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-cyan-500 outline-none"
                                placeholder="https://..."
                            />
                        </div>
                    </div>
                </div>

                {/* AI Configuration */}
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <Globe size={20} className="text-cyan-400" /> AI Configuration
                    </h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">
                                Google Gemini API Key
                                <span className="text-xs text-slate-500 ml-2">(Optional - for AI workflow analysis)</span>
                            </label>
                            <input
                                type="password"
                                name="geminiApiKey"
                                value={formData.geminiApiKey}
                                onChange={handleChange}
                                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-cyan-500 outline-none"
                                placeholder="AIza..."
                            />
                            <p className="text-xs text-slate-500 mt-1">
                                Get your API key from{' '}
                                <a href="https://aistudio.google.com/app/apikey" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:underline">
                                    Google AI Studio
                                </a>
                            </p>
                        </div>
                    </div>
                </div>

                {/* Contact Info */}
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <Mail size={20} className="text-cyan-400" /> Contact Details
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">Contact Email</label>
                            <input
                                type="email"
                                name="contactEmail"
                                value={formData.contactEmail}
                                onChange={handleChange}
                                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-cyan-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1">Contact Phone</label>
                            <input
                                type="text"
                                name="contactPhone"
                                value={formData.contactPhone}
                                onChange={handleChange}
                                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-cyan-500 outline-none"
                            />
                        </div>
                    </div>
                </div>

                {/* Social Links */}
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                    <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                        <Globe size={20} className="text-cyan-400" /> Social & Links
                    </h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1 flex items-center gap-2">
                                <Phone size={14} /> WhatsApp URL
                            </label>
                            <input
                                type="text"
                                name="whatsappUrl"
                                value={formData.whatsappUrl}
                                onChange={handleChange}
                                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-cyan-500 outline-none"
                                placeholder="https://wa.me/..."
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1 flex items-center gap-2">
                                <Instagram size={14} /> Instagram URL
                            </label>
                            <input
                                type="text"
                                name="instagramUrl"
                                value={formData.instagramUrl}
                                onChange={handleChange}
                                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-cyan-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1 flex items-center gap-2">
                                <Linkedin size={14} /> LinkedIn URL
                            </label>
                            <input
                                type="text"
                                name="linkedinUrl"
                                value={formData.linkedinUrl}
                                onChange={handleChange}
                                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-cyan-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-400 mb-1 flex items-center gap-2">
                                <Github size={14} /> GitHub URL
                            </label>
                            <input
                                type="text"
                                name="githubUrl"
                                value={formData.githubUrl}
                                onChange={handleChange}
                                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-cyan-500 outline-none"
                            />
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        type="submit"
                        className="flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg font-bold transition-colors shadow-lg shadow-cyan-500/20"
                    >
                        <Save size={20} /> Save Settings
                    </button>
                    {isSaved && (
                        <span className="text-emerald-400 font-medium animate-fade-in">Settings Saved!</span>
                    )}
                </div>
            </form>
        </div>
    );
};

export default Settings;
