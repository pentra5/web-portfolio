import React from 'react';

const JsonEditor = ({ value, onChange }) => {
    const handleChange = (e) => {
        onChange(e.target.value);
    };

    const handleFormat = () => {
        try {
            const parsed = JSON.parse(value);
            onChange(JSON.stringify(parsed, null, 2));
        } catch (e) {
            alert('Invalid JSON');
        }
    };

    return (
        <div className="relative">
            <div className="flex justify-between items-center mb-2">
                <label className="block text-sm font-medium text-slate-400">Workflow JSON</label>
                <button
                    type="button"
                    onClick={handleFormat}
                    className="text-xs text-cyan-400 hover:text-cyan-300"
                >
                    Format JSON
                </button>
            </div>
            <textarea
                value={value}
                onChange={handleChange}
                className="w-full h-64 bg-slate-950 border border-slate-800 rounded-lg px-4 py-3 text-white font-mono text-xs focus:outline-none focus:border-cyan-500 transition-colors"
                placeholder='Paste n8n workflow JSON here...'
            />
        </div>
    );
};

export default JsonEditor;
