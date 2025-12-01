import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Database, FileJson, Globe, Mail, MessageSquare, Play, Zap, X,
    Terminal, MousePointer2, ZoomIn, ZoomOut, Move, CheckCircle2, Clock
} from 'lucide-react';

// Enhanced Node Styles
const getNodeStyle = (nodeType) => {
    const type = nodeType.toLowerCase();
    if (type.includes('webhook') || type.includes('trigger')) return { icon: Globe, color: 'bg-emerald-500', header: 'bg-emerald-500/10 border-emerald-500/20' };
    if (type.includes('postgres') || type.includes('sql')) return { icon: Database, color: 'bg-blue-600', header: 'bg-blue-600/10 border-blue-600/20' };
    if (type.includes('mail') || type.includes('smtp')) return { icon: Mail, color: 'bg-red-500', header: 'bg-red-500/10 border-red-500/20' };
    if (type.includes('slack') || type.includes('discord')) return { icon: MessageSquare, color: 'bg-purple-500', header: 'bg-purple-500/10 border-purple-500/20' };
    if (type.includes('if') || type.includes('switch') || type.includes('filter')) return { icon: Zap, color: 'bg-yellow-500', header: 'bg-yellow-500/10 border-yellow-500/20' };
    if (type.includes('function') || type.includes('code')) return { icon: Terminal, color: 'bg-slate-500', header: 'bg-slate-500/10 border-slate-500/20' };
    return { icon: FileJson, color: 'bg-cyan-500', header: 'bg-cyan-500/10 border-cyan-500/20' };
};

const N8nSimulation = ({ workflowData }) => {
    const [nodes, setNodes] = useState([]);
    const [connections, setConnections] = useState([]);
    const [activeNode, setActiveNode] = useState(null);
    const [isRunning, setIsRunning] = useState(false);
    const [executionStatus, setExecutionStatus] = useState({}); // { nodeId: 'pending' | 'running' | 'success' }
    const [logs, setLogs] = useState([]);
    const [isDragging, setIsDragging] = useState(false);
    const [draggingNodeId, setDraggingNodeId] = useState(null);
    const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });
    const [scale, setScale] = useState(1);
    const [pan, setPan] = useState({ x: 0, y: 0 });
    const containerRef = useRef(null);
    const logContainerRef = useRef(null);

    // Parse workflow data
    useEffect(() => {
        if (workflowData && workflowData.nodes) {
            // Only parse if nodes are empty to preserve positions during re-renders if needed
            // But here we want to load from props. 
            // We'll assume props update means new workflow.

            // Normalize node positions to center them
            const xs = workflowData.nodes.map(n => n.position[0]);
            const ys = workflowData.nodes.map(n => n.position[1]);
            const minX = Math.min(...xs);
            const minY = Math.min(...ys);
            const maxX = Math.max(...xs);
            const maxY = Math.max(...ys);

            const centerX = (minX + maxX) / 2;
            const centerY = (minY + maxY) / 2;

            // Initial offset to center in the view
            // We use a timeout to ensure container dimensions are available or just assume standard size
            const initialPanX = 400 - centerX; // Assuming container width ~800
            const initialPanY = 300 - centerY; // Assuming container height ~600

            setPan({ x: initialPanX, y: initialPanY });

            const parsedNodes = workflowData.nodes.map(n => ({
                id: n.id,
                name: n.name,
                type: n.type,
                x: n.position[0],
                y: n.position[1],
                ...getNodeStyle(n.type),
                parameters: n.parameters
            }));
            setNodes(parsedNodes);

            // Parse connections
            const parsedConnections = [];
            if (workflowData.connections) {
                Object.keys(workflowData.connections).forEach(sourceNode => {
                    const outputs = workflowData.connections[sourceNode];
                    Object.keys(outputs).forEach(outputType => {
                        outputs[outputType].forEach(target => {
                            target.forEach(conn => {
                                parsedConnections.push({
                                    from: sourceNode,
                                    to: conn.node
                                });
                            });
                        });
                    });
                });
            }
            setConnections(parsedConnections);
        }
    }, [workflowData]);

    useEffect(() => {
        if (logContainerRef.current) {
            logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
        }
    }, [logs]);

    const runWorkflow = () => {
        if (isRunning || nodes.length === 0) return;
        setIsRunning(true);
        setLogs([]);
        setExecutionStatus({});

        let step = 0;
        // Simple execution path simulation
        // In a real engine, this would be a topological sort or graph traversal
        const executionPath = nodes.map(n => n.id);

        const interval = setInterval(() => {
            if (step >= executionPath.length) {
                clearInterval(interval);
                setIsRunning(false);
                setLogs(prev => [...prev, { msg: "Workflow executed successfully", type: "done" }]);
                return;
            }

            const nodeId = executionPath[step];
            const node = nodes.find(n => n.id === nodeId);

            if (node) {
                setExecutionStatus(prev => ({ ...prev, [nodeId]: 'running' }));
                setLogs(prev => [...prev, {
                    msg: `Executing node: ${node.name}`,
                    type: "info",
                    nodeId: node.id
                }]);

                // Simulate success after a brief delay
                setTimeout(() => {
                    setExecutionStatus(prev => ({ ...prev, [nodeId]: 'success' }));
                    setLogs(prev => [...prev, {
                        msg: `Node ${node.name} finished`,
                        type: "success",
                        nodeId: node.id
                    }]);
                }, 800);
            }
            step++;
        }, 1500);
    };

    const handleWheel = (e) => {
        // Only zoom if Ctrl/Cmd is pressed to avoid hijacking page scroll
        if (e.ctrlKey || e.metaKey) {
            e.preventDefault();
            const newScale = Math.min(Math.max(scale - e.deltaY * 0.001, 0.4), 2);
            setScale(newScale);
        }
    };

    const handleMouseDown = (e) => {
        // Only start dragging if clicking on the background (not a node)
        if (e.target === containerRef.current || e.target.tagName === 'svg') {
            setIsDragging(true);
            setLastMousePos({ x: e.clientX, y: e.clientY });
        }
    };

    const handleNodeMouseDown = (e, nodeId) => {
        e.stopPropagation(); // Prevent canvas dragging
        setDraggingNodeId(nodeId);
        setLastMousePos({ x: e.clientX, y: e.clientY });
        const node = nodes.find(n => n.id === nodeId);
        if (node) setActiveNode(node);
    };

    const handleMouseMove = (e) => {
        if (isDragging) {
            const dx = e.clientX - lastMousePos.x;
            const dy = e.clientY - lastMousePos.y;
            setPan(prev => ({ x: prev.x + dx, y: prev.y + dy }));
            setLastMousePos({ x: e.clientX, y: e.clientY });
        } else if (draggingNodeId) {
            const dx = (e.clientX - lastMousePos.x) / scale;
            const dy = (e.clientY - lastMousePos.y) / scale;

            setNodes(prev => prev.map(node => {
                if (node.id === draggingNodeId) {
                    return { ...node, x: node.x + dx, y: node.y + dy };
                }
                return node;
            }));
            setLastMousePos({ x: e.clientX, y: e.clientY });
        }
    };

    const handleMouseUp = () => {
        setIsDragging(false);
        setDraggingNodeId(null);
    };

    return (
        <div className="w-full h-[600px] bg-[#0f172a] rounded-xl border border-slate-800 relative overflow-hidden flex flex-col md:flex-row font-sans shadow-2xl">
            {/* Toolbar */}
            <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-slate-900/80 backdrop-blur p-2 rounded-lg border border-slate-700 shadow-lg">
                <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-green-500 animate-pulse' : 'bg-slate-500'}`} />
                <span className="text-xs font-medium text-slate-300">{isRunning ? 'Running...' : 'Ready'}</span>
            </div>

            <div className="absolute top-4 right-4 z-20 flex flex-col gap-2 bg-slate-900/80 backdrop-blur p-2 rounded-lg border border-slate-700 shadow-lg">
                <button onClick={() => setScale(s => Math.min(s + 0.1, 2))} className="p-2 hover:bg-slate-800 rounded text-slate-300 transition-colors"><ZoomIn size={18} /></button>
                <button onClick={() => setScale(s => Math.max(s - 0.1, 0.4))} className="p-2 hover:bg-slate-800 rounded text-slate-300 transition-colors"><ZoomOut size={18} /></button>
                <button onClick={() => { setScale(1); setPan({ x: 0, y: 0 }); }} className="p-2 hover:bg-slate-800 rounded text-slate-300 transition-colors"><Move size={18} /></button>
            </div>

            {/* Canvas Area */}
            <div
                ref={containerRef}
                className={`relative flex-1 h-full overflow-hidden bg-[#0f172a] ${isDragging ? 'cursor-grabbing' : draggingNodeId ? 'cursor-grabbing' : 'cursor-grab'}`}
                onWheel={handleWheel}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onClick={() => setActiveNode(null)}
            >
                {/* Dot Grid Background */}
                <div className="absolute inset-0 opacity-20 pointer-events-none"
                    style={{
                        backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)',
                        backgroundSize: `${24 * scale}px ${24 * scale}px`,
                        backgroundPosition: `${pan.x}px ${pan.y}px`
                    }}
                />

                <div
                    className="absolute inset-0 transition-transform duration-100 ease-out origin-top-left"
                    style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})` }}
                >
                    {/* Connections */}
                    <svg className="absolute inset-0 w-[4000px] h-[4000px] pointer-events-none overflow-visible" style={{ transform: 'translate(-1000px, -1000px)' }}>
                        <g transform="translate(1000, 1000)">
                            {connections.map((conn, i) => {
                                const start = nodes.find(n => n.id === conn.from);
                                const end = nodes.find(n => n.id === conn.to);
                                if (!start || !end) return null;

                                // Calculate connection points (right side of start, left side of end)
                                const startX = start.x + 200; // Node width
                                const startY = start.y + 40;  // Half node height roughly
                                const endX = end.x;
                                const endY = end.y + 40;

                                // Bezier curve control points
                                const dist = Math.abs(endX - startX) * 0.5;
                                const cp1x = startX + dist;
                                const cp1y = startY;
                                const cp2x = endX - dist;
                                const cp2y = endY;

                                const isExecuting = executionStatus[start.id] === 'success' && executionStatus[end.id] === 'running';
                                const isPathActive = executionStatus[start.id] === 'success';

                                return (
                                    <g key={i}>
                                        <path
                                            d={`M ${startX} ${startY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${endX} ${endY}`}
                                            fill="none"
                                            stroke={isPathActive ? "#22d3ee" : "#334155"}
                                            strokeWidth="3"
                                            className="transition-colors duration-500"
                                        />
                                        {isExecuting && (
                                            <motion.circle
                                                r="6"
                                                fill="#22d3ee"
                                                initial={{ offsetDistance: "0%" }}
                                                animate={{ offsetDistance: "100%" }}
                                                style={{ offsetPath: `path("M ${startX} ${startY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${endX} ${endY}")` }}
                                                transition={{ duration: 0.8, ease: "easeInOut" }}
                                            />
                                        )}
                                    </g>
                                );
                            })}
                        </g>
                    </svg>

                    {/* Nodes */}
                    {nodes.map((node) => (
                        <motion.div
                            key={node.id}
                            className={`absolute w-[200px] bg-slate-900 rounded-xl border shadow-xl cursor-pointer transition-all duration-200 group flex flex-col overflow-hidden ${activeNode?.id === node.id
                                ? 'border-cyan-500 ring-4 ring-cyan-500/20 z-30 scale-105'
                                : executionStatus[node.id] === 'running'
                                    ? 'border-yellow-500 ring-2 ring-yellow-500/20 z-20'
                                    : executionStatus[node.id] === 'success'
                                        ? 'border-emerald-500/50 z-10'
                                        : 'border-slate-700 hover:border-slate-500 z-10'
                                }`}
                            style={{ left: node.x, top: node.y }}
                            onMouseDown={(e) => handleNodeMouseDown(e, node.id)}
                        >
                            {/* Node Header */}
                            <div className={`p-3 flex items-center gap-3 border-b ${node.header}`}>
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${node.color} text-white shadow-lg`}>
                                    <node.icon size={16} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs font-bold text-slate-200 truncate">{node.name}</p>
                                    <p className="text-[10px] text-slate-400 truncate opacity-80">{node.type.split('.').pop()}</p>
                                </div>
                                {executionStatus[node.id] === 'success' && <CheckCircle2 size={16} className="text-emerald-500" />}
                                {executionStatus[node.id] === 'running' && <Clock size={16} className="text-yellow-500 animate-spin" />}
                            </div>

                            {/* Node Body */}
                            <div className="p-3 bg-slate-900/50">
                                <div className="space-y-1">
                                    {Object.keys(node.parameters).slice(0, 2).map(key => (
                                        <div key={key} className="flex justify-between text-[10px]">
                                            <span className="text-slate-500 capitalize">{key}:</span>
                                            <span className="text-slate-300 truncate max-w-[80px]">{typeof node.parameters[key] === 'object' ? '...' : node.parameters[key]}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Input/Output Dots */}
                            <div className="absolute top-1/2 -left-1.5 w-3 h-3 bg-slate-400 rounded-full border-2 border-slate-900 group-hover:bg-cyan-400 transition-colors" />
                            <div className="absolute top-1/2 -right-1.5 w-3 h-3 bg-slate-400 rounded-full border-2 border-slate-900 group-hover:bg-cyan-400 transition-colors" />
                        </motion.div>
                    ))}
                </div>

                {/* Floating Action Button */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30">
                    <button
                        onClick={runWorkflow}
                        disabled={isRunning || nodes.length === 0}
                        className={`flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-full text-sm font-bold transition-all shadow-xl shadow-cyan-500/25 border border-white/10 ${isRunning ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105 hover:-translate-y-1'}`}
                    >
                        <Play size={20} fill="currentColor" />
                        {isRunning ? 'Executing Workflow...' : 'Run Simulation'}
                    </button>
                </div>
            </div>

            {/* Sidebar / Logs Panel */}
            <AnimatePresence>
                {(activeNode || logs.length > 0) && (
                    <motion.div
                        initial={{ width: 0, opacity: 0 }}
                        animate={{ width: 320, opacity: 1 }}
                        exit={{ width: 0, opacity: 0 }}
                        className="h-full bg-slate-900 border-l border-slate-800 flex flex-col overflow-hidden shadow-2xl z-40"
                    >
                        {activeNode && !isRunning ? (
                            <div className="flex flex-col h-full">
                                <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900">
                                    <h3 className="font-bold text-slate-200 flex items-center gap-2">
                                        <activeNode.icon className="w-4 h-4 text-cyan-400" />
                                        Node Inspector
                                    </h3>
                                    <button onClick={() => setActiveNode(null)} className="text-slate-500 hover:text-white transition-colors">
                                        <X size={18} />
                                    </button>
                                </div>
                                <div className="p-4 overflow-y-auto flex-1">
                                    <div className="space-y-6">
                                        <div>
                                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 block">Configuration</label>
                                            <div className="bg-slate-950 rounded-lg border border-slate-800 p-3">
                                                <div className="flex items-center gap-3 mb-3">
                                                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${activeNode.color} text-white`}>
                                                        <activeNode.icon size={20} />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-white text-sm">{activeNode.name}</p>
                                                        <p className="text-xs text-slate-400">{activeNode.type}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div>
                                            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 block">Parameters</label>
                                            <div className="bg-slate-950 rounded-lg p-3 border border-slate-800 font-mono text-xs text-cyan-300 overflow-x-auto">
                                                <pre>{JSON.stringify(activeNode.parameters, null, 2)}</pre>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="flex flex-col h-full">
                                <div className="p-3 border-b border-slate-800 bg-slate-900 flex items-center gap-2">
                                    <Terminal size={14} className="text-slate-400" />
                                    <span className="font-mono text-xs font-bold text-slate-300">EXECUTION LOGS</span>
                                </div>
                                <div ref={logContainerRef} className="flex-1 overflow-y-auto p-4 space-y-2 font-mono text-[11px]">
                                    {logs.map((log, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            className={`p-2 rounded border-l-2 ${log.type === 'success' ? 'border-emerald-500 bg-emerald-500/5 text-emerald-400' :
                                                log.type === 'info' ? 'border-blue-500 bg-blue-500/5 text-blue-400' :
                                                    'border-slate-600 bg-slate-800 text-slate-300'
                                                }`}
                                        >
                                            <span className="opacity-40 mr-2">[{new Date().toLocaleTimeString().split(' ')[0]}]</span>
                                            {log.msg}
                                        </motion.div>
                                    ))}
                                    {logs.length === 0 && (
                                        <div className="flex flex-col items-center justify-center h-40 text-slate-600 gap-2">
                                            <MousePointer2 size={24} />
                                            <p>Ready to execute...</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default N8nSimulation;
