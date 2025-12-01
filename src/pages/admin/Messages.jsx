import React from 'react';
import { useData } from '../../context/DataContext';
import { Mail, Clock, User } from 'lucide-react';

const Messages = () => {
    const { messages } = useData();

    return (
        <div>
            <h2 className="text-2xl font-bold text-white mb-8">Inbox</h2>

            <div className="space-y-4">
                {messages.length === 0 ? (
                    <div className="text-center py-20 bg-slate-900 rounded-xl border border-slate-800">
                        <Mail className="w-12 h-12 text-slate-600 mx-auto mb-4" />
                        <p className="text-slate-400">No messages received yet.</p>
                    </div>
                ) : (
                    messages.map((msg) => (
                        <div key={msg.id} className="bg-slate-900 p-6 rounded-xl border border-slate-800 hover:border-slate-700 transition-colors">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 rounded-full bg-slate-800 text-cyan-400">
                                        <User size={20} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-white">{msg.name}</h3>
                                        <p className="text-sm text-slate-400">{msg.email}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 text-xs text-slate-500">
                                    <Clock size={14} />
                                    <span>{new Date(msg.date).toLocaleString()}</span>
                                </div>
                            </div>
                            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 text-slate-300 text-sm leading-relaxed">
                                {msg.message}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Messages;
