import React from 'react';
import { useData } from '../../context/DataContext';
import { Briefcase, Users, MessageSquare, TrendingUp } from 'lucide-react';

const StatCard = ({ title, value, icon: Icon, color }) => (
    <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
        <div className="flex items-center justify-between mb-4">
            <div className={`p-3 rounded-lg bg-slate-800 ${color}`}>
                <Icon size={24} />
            </div>
            <span className="text-xs font-medium text-slate-500 bg-slate-950 px-2 py-1 rounded">
                Total
            </span>
        </div>
        <h3 className="text-3xl font-bold text-white mb-1">{value}</h3>
        <p className="text-slate-400 text-sm">{title}</p>
    </div>
);

const Dashboard = () => {
    const { projects, team, messages } = useData();

    return (
        <div>
            <h2 className="text-2xl font-bold text-white mb-8">Dashboard Overview</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                    title="Active Projects"
                    value={projects.length}
                    icon={Briefcase}
                    color="text-cyan-400"
                />
                <StatCard
                    title="Team Members"
                    value={team.length}
                    icon={Users}
                    color="text-purple-400"
                />
                <StatCard
                    title="Messages"
                    value={messages.length}
                    icon={MessageSquare}
                    color="text-yellow-400"
                />
                <StatCard
                    title="Views (Mock)"
                    value="1.2k"
                    icon={TrendingUp}
                    color="text-emerald-400"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                    <h3 className="text-lg font-bold text-white mb-4">Recent Messages</h3>
                    <div className="space-y-4">
                        {messages.slice(0, 3).map((msg) => (
                            <div key={msg.id} className="p-4 bg-slate-950 rounded-lg border border-slate-800">
                                <div className="flex justify-between items-start mb-2">
                                    <span className="font-medium text-white">{msg.name || 'Anonymous'}</span>
                                    <span className="text-xs text-slate-500">{new Date(msg.date).toLocaleDateString()}</span>
                                </div>
                                <p className="text-sm text-slate-400 line-clamp-2">{msg.message}</p>
                            </div>
                        ))}
                        {messages.length === 0 && (
                            <p className="text-slate-500 text-center py-4">No messages yet.</p>
                        )}
                    </div>
                </div>

                <div className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                    <h3 className="text-lg font-bold text-white mb-4">Quick Actions</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <button className="p-4 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-lg text-left transition-colors group">
                            <Briefcase className="w-6 h-6 text-cyan-400 mb-2 group-hover:scale-110 transition-transform" />
                            <span className="block font-medium text-white">Add Project</span>
                            <span className="text-xs text-slate-500">Update portfolio</span>
                        </button>
                        <button className="p-4 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-lg text-left transition-colors group">
                            <Users className="w-6 h-6 text-purple-400 mb-2 group-hover:scale-110 transition-transform" />
                            <span className="block font-medium text-white">Update Team</span>
                            <span className="text-xs text-slate-500">Manage profiles</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
