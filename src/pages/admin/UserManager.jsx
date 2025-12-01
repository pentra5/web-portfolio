import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Edit2, Save, X, User } from 'lucide-react';

const UserManager = () => {
    const { team, updateTeamMember } = useData();
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({});

    const handleEdit = (member) => {
        setEditingId(member.id);
        setFormData(member);
    };

    const handleSave = () => {
        updateTeamMember(editingId, formData);
        setEditingId(null);
    };

    const handleCancel = () => {
        setEditingId(null);
        setFormData({});
    };

    return (
        <div>
            <h2 className="text-2xl font-bold text-white mb-8">Team Manager</h2>

            <div className="grid grid-cols-1 gap-6">
                {team.map((member) => (
                    <div key={member.id} className="bg-slate-900 p-6 rounded-xl border border-slate-800">
                        {editingId === member.id ? (
                            <div className="space-y-4">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-lg font-bold text-white">Edit Profile</h3>
                                    <button onClick={handleCancel} className="text-slate-400 hover:text-white">
                                        <X size={20} />
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-400 mb-1">Name</label>
                                        <input
                                            type="text"
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-cyan-500 outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-400 mb-1">Role</label>
                                        <input
                                            type="text"
                                            value={formData.role}
                                            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-cyan-500 outline-none"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Bio</label>
                                    <textarea
                                        value={formData.bio}
                                        onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-cyan-500 outline-none"
                                        rows="3"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-400 mb-1">Skills (comma separated)</label>
                                    <input
                                        type="text"
                                        value={formData.skills.join(', ')}
                                        onChange={(e) => setFormData({ ...formData, skills: e.target.value.split(',').map(s => s.trim()) })}
                                        className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-white focus:border-cyan-500 outline-none"
                                    />
                                </div>

                                <div className="flex justify-end gap-3 pt-4">
                                    <button
                                        onClick={handleCancel}
                                        className="px-4 py-2 text-slate-400 hover:text-white"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={handleSave}
                                        className="flex items-center gap-2 px-6 py-2 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg transition-colors"
                                    >
                                        <Save size={18} /> Save Changes
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="flex items-start justify-between">
                                <div className="flex gap-4">
                                    <div className={`w-16 h-16 rounded-full bg-gradient-to-r ${member.color} p-1`}>
                                        <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center">
                                            <User className="w-8 h-8 text-slate-400" />
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white">{member.name}</h3>
                                        <p className="text-cyan-400 text-sm font-medium mb-2">{member.role}</p>
                                        <p className="text-slate-400 text-sm mb-3 max-w-xl">{member.bio}</p>
                                        <div className="flex flex-wrap gap-2">
                                            {member.skills.map((skill, i) => (
                                                <span key={i} className="text-xs px-2 py-1 rounded bg-slate-950 text-slate-500 border border-slate-800">
                                                    {skill}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={() => handleEdit(member)}
                                    className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                                >
                                    <Edit2 size={18} />
                                </button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UserManager;
