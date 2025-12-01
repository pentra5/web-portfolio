import React, { createContext, useContext, useState, useEffect } from 'react';
import { Database, FileJson, Globe, Mail, MessageSquare, Zap } from 'lucide-react';
import N8nSimulation from '../components/N8nSimulation';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

const initialProjects = [
    {
        id: 1,
        title: "E-Commerce Dashboard",
        category: "Web",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
        desc: "Full-stack analytics dashboard with real-time data visualization.",
        link: "#",
        previewUrl: "https://example.com",
        featured: true
    },
    {
        id: 2,
        title: "Lead Gen Automation",
        category: "Automation",
        // Note: Components can't be stored in localStorage easily. 
        // We'll handle the 'component' property logic in the PortfolioGrid based on category/id.
        desc: "Complex n8n workflow processing 1000+ leads daily with zero manual input.",
        featured: true,
        workflowData: {
            "nodes": [
                { "id": "1", "name": "Webhook", "type": "n8n-nodes-base.webhook", "position": [100, 300], "parameters": { "path": "webhook", "httpMethod": "POST" } },
                { "id": "2", "name": "Filter Data", "type": "n8n-nodes-base.filter", "position": [300, 300], "parameters": { "conditions": { "string": [{ "value1": "={{$json.body.type}}", "value2": "lead" }] } } },
                { "id": "3", "name": "Postgres", "type": "n8n-nodes-base.postgres", "position": [500, 200], "parameters": { "operation": "insert", "schema": "public", "table": "leads" } },
                { "id": "4", "name": "Slack", "type": "n8n-nodes-base.slack", "position": [700, 300], "parameters": { "channel": "sales", "text": "New lead: {{$json.body.name}}" } },
                { "id": "5", "name": "Email", "type": "n8n-nodes-base.emailSend", "position": [500, 400], "parameters": { "to": "admin@example.com", "subject": "New Lead" } }
            ],
            "connections": {
                "1": { "main": [[{ "node": "2", "type": "main", "index": 0 }]] },
                "2": { "main": [[{ "node": "3", "type": "main", "index": 0 }], [{ "node": "5", "type": "main", "index": 0 }]] },
                "3": { "main": [[{ "node": "4", "type": "main", "index": 0 }]] },
                "5": { "main": [[{ "node": "4", "type": "main", "index": 0 }]] }
            }
        }
    },
    {
        id: 3,
        title: "Cinematic Showreel",
        category: "Media",
        image: "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=800&q=80",
        desc: "4K video production for a luxury travel brand.",
        videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
        featured: true
    },
    {
        id: 4,
        title: "SaaS Landing Page",
        category: "Web",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800",
        desc: "High-conversion landing page with 3D elements and smooth scrolling.",
        link: "https://example.com",
        featured: false
    },
];

const initialTeam = [
    {
        id: 1,
        name: "The Developer",
        role: "Full Stack & Systems",
        bio: "Master of code and architecture. Builds robust systems and scalable web applications.",
        skills: ["React", "Node.js", "System Design"],
        color: "from-cyan-400 to-blue-600"
    },
    {
        id: 2,
        name: "The Designer",
        role: "UI/UX & Creative",
        bio: "Crafts beautiful, intuitive interfaces that delight users and elevate brands.",
        skills: ["UI/UX", "Figma", "Motion Design"],
        color: "from-purple-400 to-pink-600"
    },
    {
        id: 3,
        name: "The Media Expert",
        role: "Video & Production",
        bio: "Visual storyteller. Creates compelling video content and immersive media experiences.",
        skills: ["Video Editing", "Motion Graphics", "Storytelling"],
        color: "from-yellow-400 to-orange-600"
    }
];

export const DataProvider = ({ children }) => {
    // Categories State
    const [categories, setCategories] = useState(() => {
        const saved = localStorage.getItem('categories');
        return saved ? JSON.parse(saved) : ['Web', 'Automation', 'Media'];
    });

    // Site Settings State
    const [siteSettings, setSiteSettings] = useState(() => {
        const saved = localStorage.getItem('siteSettings');
        return saved ? JSON.parse(saved) : {
            appName: 'Portfolio',
            logoUrl: '',
            contactEmail: 'hello@example.com',
            contactPhone: '+6281234567890',
            whatsappUrl: 'https://wa.me/6281234567890',
            instagramUrl: 'https://instagram.com',
            linkedinUrl: 'https://linkedin.com',
            githubUrl: 'https://github.com',
            geminiApiKey: ''
        };
    });

    // Testimonials State
    const [testimonials, setTestimonials] = useState(() => {
        const saved = localStorage.getItem('testimonials');
        return saved ? JSON.parse(saved) : [
            {
                id: 1,
                name: "Sarah Johnson",
                role: "CEO at TechFlow",
                image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces",
                quote: "The automation workflow they built saved us 20 hours a week. Incredible ROI and stunning design work."
            },
            {
                id: 2,
                name: "Michael Chen",
                role: "Founder, StartUp Inc",
                image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=faces",
                quote: "Best web development team I've worked with. The attention to detail in the UI is unmatched."
            }
        ];
    });

    const [projects, setProjects] = useState(() => {
        const saved = localStorage.getItem('projects');
        return saved ? JSON.parse(saved) : initialProjects;
    });

    const [team, setTeam] = useState(() => {
        const saved = localStorage.getItem('team');
        return saved ? JSON.parse(saved) : initialTeam;
    });

    const [messages, setMessages] = useState(() => {
        const saved = localStorage.getItem('messages');
        return saved ? JSON.parse(saved) : [];
    });

    const [isAuthenticated, setIsAuthenticated] = useState(() => {
        return localStorage.getItem('isAuthenticated') === 'true';
    });

    useEffect(() => {
        localStorage.setItem('projects', JSON.stringify(projects));
        localStorage.setItem('team', JSON.stringify(team));
        localStorage.setItem('messages', JSON.stringify(messages));
        localStorage.setItem('siteSettings', JSON.stringify(siteSettings));
        localStorage.setItem('testimonials', JSON.stringify(testimonials));
        localStorage.setItem('categories', JSON.stringify(categories));
    }, [projects, team, messages, siteSettings, testimonials, categories]);

    useEffect(() => {
        localStorage.setItem('isAuthenticated', isAuthenticated);
    }, [isAuthenticated]);

    const addProject = (project) => {
        setProjects([...projects, { ...project, id: Date.now() }]);
    };

    const updateProject = (id, updatedProject) => {
        setProjects(projects.map(p => p.id === id ? { ...updatedProject, id } : p));
    };

    const deleteProject = (id) => {
        setProjects(projects.filter(p => p.id !== id));
    };

    // Category Actions
    const addCategory = (category) => {
        if (!categories.includes(category)) {
            setCategories([...categories, category]);
        }
    };

    const deleteCategory = (category) => {
        setCategories(categories.filter(c => c !== category));
    };

    const updateTeamMember = (id, updatedMember) => {
        setTeam(team.map(m => m.id === id ? { ...updatedMember, id } : m));
    };

    const addMessage = (message) => {
        setMessages([{ ...message, id: Date.now(), date: new Date().toISOString() }, ...messages]);
    };

    const markMessageRead = (id) => {
        setMessages(messages.map(m => m.id === id ? { ...m, read: true } : m));
    };

    const deleteMessage = (id) => {
        setMessages(messages.filter(m => m.id !== id));
    };

    // Site Settings Actions
    const updateSiteSettings = (newSettings) => {
        setSiteSettings(newSettings);
    };

    // Testimonial Actions
    const addTestimonial = (testimonial) => {
        setTestimonials([...testimonials, { ...testimonial, id: Date.now() }]);
    };

    const updateTestimonial = (id, updatedTestimonial) => {
        setTestimonials(testimonials.map(t => t.id === id ? { ...updatedTestimonial, id } : t));
    };

    const deleteTestimonial = (id) => {
        setTestimonials(testimonials.filter(t => t.id !== id));
    };

    const login = (password) => {
        if (password === 'admin123') {
            setIsAuthenticated(true);
            return true;
        }
        return false;
    };

    const logout = () => {
        setIsAuthenticated(false);
    };

    return (
        <DataContext.Provider value={{
            projects, addProject, updateProject, deleteProject,
            categories, addCategory, deleteCategory,
            team, updateTeamMember,
            messages, addMessage, markMessageRead, deleteMessage,
            siteSettings, updateSiteSettings,
            testimonials, addTestimonial, updateTestimonial, deleteTestimonial,
            isAuthenticated, login, logout
        }}>
            {children}
        </DataContext.Provider>
    );
};
