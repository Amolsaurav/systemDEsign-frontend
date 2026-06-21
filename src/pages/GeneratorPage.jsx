import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { systemService } from '../services/systemService';
import MermaidViewer from '../components/MermaidViewer';
import { 
  Sparkles, Layers, Database, Zap, Cpu, Bookmark, 
  Trash2, Printer, Copy, Check, ChevronLeft, ArrowRight 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const GeneratorPage = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState('Advanced');
  const [systemType, setSystemType] = useState('High Level Design');
  const [trafficScale, setTrafficScale] = useState('Massive Scale');
  const [requirements, setRequirements] = useState('');
  
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [design, setDesign] = useState(null);
  const [copiedTab, setCopiedTab] = useState(false);

  // Check if loading existing design from URL query params
  useEffect(() => {
    const id = searchParams.get('id');
    const topicParam = searchParams.get('topic');
    const difficultyParam = searchParams.get('difficulty');
    const scaleParam = searchParams.get('scale');
    const typeParam = searchParams.get('type');

    if (id) {
      loadDesign(id);
    } else if (topicParam) {
      setTopic(topicParam);
      if (difficultyParam) setDifficulty(difficultyParam);
      if (scaleParam) setTrafficScale(scaleParam);
      if (typeParam) setSystemType(typeParam);
      
      // Auto-trigger generation if topic is defined
      handleGenerate(null, topicParam, difficultyParam || 'Advanced', typeParam || 'High Level Design', scaleParam || 'Massive Scale', '');
    }
  }, [searchParams]);

  const loadDesign = async (id) => {
    try {
      setLoading(true);
      const data = await systemService.getDetails(id);
      setDesign(data);
      // Map loaded values to controls
      setTopic(data.title);
      setDifficulty(data.difficulty);
      setSystemType(data.systemType);
      setTrafficScale(data.trafficScale);
      setRequirements(data.requirements || '');
    } catch (err) {
      console.error('Failed to load system design details:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerate = async (e, customTopic, customDiff, customType, customScale, customReqs) => {
    if (e) e.preventDefault();
    const activeTopic = customTopic || topic;
    if (!activeTopic.trim()) return;

    setLoading(true);
    setDesign(null);
    try {
      const data = await systemService.generate(
        activeTopic,
        customDiff || difficulty,
        customType || systemType,
        customScale || trafficScale,
        customReqs !== undefined ? customReqs : requirements
      );
      setDesign(data);
      // Update URL to generated ID silently
      navigate(`/generator?id=${data.id}`, { replace: true });
    } catch (err) {
      console.error('Generation failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleSave = async () => {
    if (!design) return;
    try {
      const resp = await systemService.toggleSave(design.id);
      setDesign((prev) => ({ ...prev, saved: resp.saved }));
    } catch (err) {
      console.error('Failed to toggle save:', err);
    }
  };

  const handleCopyTabContent = () => {
    if (!design) return;
    let text = '';
    
    if (activeTab === 'overview' && design.overviewParsed) {
      text = `## Architecture Overview\n${design.overviewParsed.summary}\n\nComponents:\n` +
             design.overviewParsed.components.map(c => `- ${c.name}: ${c.description}`).join('\n');
    } else if (activeTab === 'schema' && design.schemaParsed) {
      text = `## Database Schema\n` +
             design.schemaParsed.tables.map(t => `### Table: ${t.tableName}\nColumns:\n` + 
             t.columns.map(c => `  - ${c.name} (${c.type}) ${c.key}`).join('\n') + 
             `\nRelationships:\n` + t.relationships.map(r => `  - ${r}`).join('\n')).join('\n\n');
    } else if (activeTab === 'api' && design.apiParsed) {
      text = `## REST API Design\n` + 
             design.apiParsed.endpoints.map(ep => `### ${ep.method} ${ep.path}\n${ep.description}\nRequest Body:\n\`\`\`json\n${ep.requestBody}\n\`\`\`\nResponse Body:\n\`\`\`json\n${ep.responseBody}\n\`\`\``).join('\n\n');
    } else if (activeTab === 'scaling' && design.scalingParsed) {
      text = `## Scaling Strategy\n` + 
             design.scalingParsed.strategies.map(s => `### ${s.title}\n${s.details}`).join('\n\n');
    } else if (activeTab === 'tech' && design.techParsed) {
      text = `## Tech Stack Recommendations\n` + 
             Object.entries(design.techParsed).map(([k, v]) => `- ${k.toUpperCase()}: ${v}`).join('\n');
    } else if (activeTab === 'diagram') {
      text = design.diagramMermaidCode;
    }

    navigator.clipboard.writeText(text);
    setCopiedTab(true);
    setTimeout(() => setCopiedTab(false), 2000);
  };

  // Safe parsers for backend TEXT JSON columns
  const parseJsonSafe = (rawJson) => {
    if (!rawJson) return null;
    if (typeof rawJson === 'object') return rawJson;
    try {
      return JSON.parse(rawJson);
    } catch (e) {
      return null;
    }
  };

  if (design) {
    design.overviewParsed = parseJsonSafe(design.architectureOverviewJson);
    design.schemaParsed = parseJsonSafe(design.databaseSchemaJson);
    design.apiParsed = parseJsonSafe(design.apiDesignJson);
    design.scalingParsed = parseJsonSafe(design.scalingStrategyJson);
    design.techParsed = parseJsonSafe(design.techStackJson);
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Cpu },
    { id: 'schema', label: 'DB Schema', icon: Database },
    { id: 'api', label: 'REST APIs', icon: Zap },
    { id: 'scaling', label: 'Scaling', icon: Layers },
    { id: 'tech', label: 'Tech Stack', icon: Sparkles },
    { id: 'diagram', label: 'Flow Diagram', icon: Cpu }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16 selection:bg-indigo-500 selection:text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* Breadcrumb Header */}
        <div className="flex items-center justify-between no-print border-b border-slate-900 pb-5">
          <button
            onClick={() => navigate('/dashboard')}
            className="inline-flex items-center space-x-1.5 text-xs text-slate-450 hover:text-slate-100 font-semibold transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Back to Dashboard</span>
          </button>

          {design && (
            <div className="flex items-center space-x-2">
              <button
                onClick={handleToggleSave}
                className={`flex items-center space-x-1.5 px-3 py-1.8 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  design.saved
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                    : 'bg-slate-800 border-slate-700/50 text-slate-300 hover:text-slate-100'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5" fill={design.saved ? "currentColor" : "none"} />
                <span>{design.saved ? 'Saved' : 'Save Design'}</span>
              </button>
              <button
                onClick={() => window.print()}
                className="flex items-center space-x-1.5 px-3 py-1.8 rounded-xl text-xs font-semibold bg-slate-800 border border-slate-700/50 hover:border-indigo-500/40 text-slate-300 hover:text-slate-100 transition-all cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print PDF</span>
              </button>
            </div>
          )}
        </div>

        {/* Core Generator Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Form Widget Column */}
          <div className="lg:col-span-4 space-y-6 no-print">
            <div className="glass-card p-6 rounded-3xl border border-slate-900 space-y-5">
              <div className="flex items-center space-x-2">
                <Sparkles className="h-5 w-5 text-indigo-400 animate-spin" style={{ animationDuration: '3s' }} />
                <h3 className="text-base font-bold text-slate-100">Generate Architecture</h3>
              </div>

              <form onSubmit={handleGenerate} className="space-y-4">
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-semibold text-slate-350">System Idea / Query</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. URL Shortener, Uber, Chat App..."
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl py-3 px-4 text-xs text-slate-200 placeholder-slate-650 focus:outline-none focus:border-indigo-500/80 transition-all font-semibold"
                  />
                  <div className="pt-1.5 flex flex-wrap gap-1.5">
                    {['URL Shortener', 'Netflix', 'Chat App'].map((example, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setTopic(example)}
                        className="text-[9px] font-bold font-mono px-2 py-0.5 rounded bg-slate-900 border border-slate-850 hover:border-indigo-500/40 text-slate-400 hover:text-slate-200 transition-all cursor-pointer"
                      >
                        {example}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-semibold text-slate-350 flex items-center justify-between">
                    <span>Functional & Non-Functional Specs</span>
                    <span className="text-[10px] text-slate-500 font-normal font-sans">Optional</span>
                  </label>
                  <textarea
                    placeholder="e.g., Must support media uploads, <150ms message delivery, or read receipts..."
                    value={requirements}
                    onChange={(e) => setRequirements(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2.5 px-3.5 text-xs text-slate-200 placeholder-slate-650 focus:outline-none focus:border-indigo-500/80 transition-all font-sans resize-y min-h-[90px]"
                  />
                </div>

                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-semibold text-slate-350">Difficulty Level</label>
                  <select
                    value={difficulty}
                    onChange={(e) => setDifficulty(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl py-3 px-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500/80 transition-all font-mono"
                  >
                    <option value="Beginner">Beginner (Basic components)</option>
                    <option value="Intermediate">Intermediate (Scalable setup)</option>
                    <option value="Advanced">Advanced (High-scale microservices)</option>
                  </select>
                </div>

                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-semibold text-slate-350">System Type</label>
                  <select
                    value={systemType}
                    onChange={(e) => setSystemType(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl py-3 px-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500/80 transition-all font-mono"
                  >
                    <option value="High Level Design">High Level Design (HLD)</option>
                    <option value="Low Level Design">Low Level Design (LLD)</option>
                  </select>
                </div>

                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-semibold text-slate-350">Traffic Scale</label>
                  <select
                    value={trafficScale}
                    onChange={(e) => setTrafficScale(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl py-3 px-3 text-xs text-slate-200 focus:outline-none focus:border-indigo-500/80 transition-all font-mono"
                  >
                    <option value="Small Scale">Small Scale (Basic single DB)</option>
                    <option value="Medium Scale">Medium Scale (Replication & caches)</option>
                    <option value="Massive Scale">Massive Scale (Sharding & microservices)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-700/50 text-white font-semibold text-xs transition-all shadow-glow hover:shadow-glow-hover cursor-pointer"
                >
                  <span>{loading ? 'Processing Design...' : 'Generate Visuals'}</span>
                  {!loading && <ArrowRight className="h-4 w-4" />}
                </button>
              </form>
            </div>
          </div>

          {/* Right Workspace Tabs Column */}
          <div className="lg:col-span-8 space-y-6">
            
            {loading && !design ? (
              <div className="glass-card p-12 sm:p-20 rounded-3xl border border-slate-900 text-center flex flex-col items-center justify-center space-y-6 min-h-[400px]">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-2 border-indigo-500/20 border-t-indigo-500 border-b-indigo-500 animate-spin" />
                  <Sparkles className="h-6 w-6 text-indigo-400 absolute top-5 left-5 animate-pulse" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-100">Generating System Architecture</h3>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                    Powering modern applications with smart database design, seamless API integration, efficient caching strategies, and automated flowchart generation...
                  </p> 
                </div>
              </div>
            ) : !design ? (
              <div className="glass-card p-12 sm:p-20 rounded-3xl border border-slate-900 text-center flex flex-col items-center justify-center space-y-6 min-h-[400px]">
                <Cpu className="h-14 w-14 text-slate-700 animate-bounce" style={{ animationDuration: '4s' }} />
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-slate-100">Visualizer Canvas Empty</h3>
                  <p className="text-xs text-slate-450 max-w-xs mx-auto leading-relaxed">
                    Provide a system idea like "Design Uber" or "Netflix" on the left panel to initialize your visual architect canvas.
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-6 animate-in fade-in zoom-in-95 duration-300">
                {/* Active Info Header */}
                <div className="flex items-start justify-between flex-wrap gap-4 border-b border-slate-900 pb-4">
                  <div className="text-left">
                    <h2 className="text-2xl font-black text-slate-100">{design.title}</h2>
                    <p className="text-xs text-slate-400 mt-1 font-mono">
                      Scale: {design.trafficScale} | Difficulty: {design.difficulty} | {design.systemType}
                    </p>
                  </div>
                </div>

                {/* Workspace Tabs Header */}
                <div className="flex overflow-x-auto gap-2 bg-slate-900/40 p-2 rounded-2xl border border-slate-900/60 no-print">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center space-x-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer whitespace-nowrap ${
                        activeTab === tab.id
                          ? 'bg-indigo-600/20 border-indigo-500/35 text-indigo-300 shadow-glow'
                          : 'text-slate-400 hover:text-slate-200 border-transparent hover:bg-slate-850/50'
                      }`}
                    >
                      <tab.icon className="h-4 w-4" />
                      <span>{tab.label}</span>
                    </button>
                  ))}
                </div>

                {/* Tab Copy Header Button */}
                <div className="flex justify-end no-print">
                  <button
                    onClick={handleCopyTabContent}
                    className="flex items-center space-x-1.5 px-3.5 py-1.8 rounded-xl text-[11px] font-semibold bg-slate-900 border border-slate-850 hover:border-indigo-500/40 text-slate-350 hover:text-slate-100 transition-all cursor-pointer"
                  >
                    {copiedTab ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedTab ? 'Copied Details!' : 'Copy Section Markdown'}</span>
                  </button>
                </div>

                {/* Tab Rendering Content Panels */}
                <div className="mt-4 text-left">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      {/* OVERVIEW TAB */}
                      {activeTab === 'overview' && design.overviewParsed && (
                        <div className="space-y-6">
                          {design.requirements && (
                            <div className="glass-card p-6 rounded-3xl border border-slate-900 space-y-3">
                              <h3 className="text-sm font-bold text-indigo-300 font-mono flex items-center space-x-1.5">
                                <Sparkles className="h-4 w-4" />
                                <span>🎯 Target Requirements</span>
                              </h3>
                              <p className="text-xs text-slate-300 leading-relaxed font-sans whitespace-pre-wrap">
                                {design.requirements}
                              </p>
                            </div>
                          )}

                          <div className="glass-card p-6 rounded-3xl border border-slate-900 space-y-4">
                            <h3 className="text-base font-bold text-slate-100">System Summary</h3>
                            <p className="text-xs text-slate-300 leading-relaxed font-sans">
                              {design.overviewParsed.summary}
                            </p>
                          </div>

                          <div className="space-y-4">
                            <h3 className="text-base font-bold text-slate-100">Key Service Components</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              {design.overviewParsed.components?.map((comp, idx) => (
                                <div key={idx} className="glass-card p-5 rounded-2xl border border-slate-900/60 flex flex-col">
                                  <h4 className="text-xs font-bold text-indigo-300 font-mono mb-1.5">{comp.name}</h4>
                                  <p className="text-[11px] text-slate-350 leading-relaxed flex-grow">{comp.description}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* DATABASE SCHEMA TAB */}
                      {activeTab === 'schema' && design.schemaParsed && (
                        <div className="space-y-6">
                          {design.schemaParsed.tables?.map((table, idx) => (
                            <div key={idx} className="glass-card p-6 rounded-3xl border border-slate-900 space-y-4">
                              <div className="flex justify-between items-center pb-2 border-b border-slate-850">
                                <h4 className="text-sm font-bold text-cyan-300 font-mono">
                                  🗄️ table: {table.tableName}
                                </h4>
                              </div>

                              {/* Schema Table Columns */}
                              <div className="overflow-x-auto rounded-xl border border-slate-850">
                                <table className="w-full text-left border-collapse">
                                  <thead>
                                    <tr className="bg-slate-950/60 border-b border-slate-850 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                      <th className="py-2.5 px-4">Column</th>
                                      <th className="py-2.5 px-4">SQL Type</th>
                                      <th className="py-2.5 px-4">Constraints</th>
                                    </tr>
                                  </thead>
                                  <tbody className="divide-y divide-slate-850/60 text-[11px] font-mono">
                                    {table.columns?.map((col, cIdx) => (
                                      <tr key={cIdx} className="hover:bg-slate-900/35 transition-colors">
                                        <td className="py-2 px-4 text-slate-200 font-semibold">{col.name}</td>
                                        <td className="py-2 px-4 text-cyan-300">{col.type}</td>
                                        <td className="py-2 px-4">
                                          {col.key ? (
                                            <span className={`px-2 py-0.5 rounded text-[8px] font-bold ${
                                              col.key.includes('PRIMARY') 
                                                ? 'bg-amber-500/10 text-amber-400 border border-amber-500/15' 
                                                : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/15'
                                            }`}>
                                              {col.key}
                                            </span>
                                          ) : (
                                            <span className="text-slate-600">-</span>
                                          )}
                                        </td>
                                      </tr>
                                    ))}
                                  </tbody>
                                </table>
                              </div>

                              {/* Schema Table Relationships */}
                              {table.relationships && table.relationships.length > 0 && (
                                <div className="pt-2">
                                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 font-mono">
                                    Relationships:
                                  </h5>
                                  <ul className="space-y-1">
                                    {table.relationships.map((rel, rIdx) => (
                                      <li key={rIdx} className="text-[11px] text-slate-350 leading-relaxed font-mono flex items-start space-x-1.5">
                                        <span className="text-cyan-400 font-semibold">•</span>
                                        <span>{rel}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}

                      {/* API DESIGN TAB */}
                      {activeTab === 'api' && design.apiParsed && (
                        <div className="space-y-6">
                          {design.apiParsed.endpoints?.map((ep, idx) => (
                            <div key={idx} className="glass-card p-6 rounded-3xl border border-slate-900 space-y-4">
                              <div className="flex items-center space-x-3 pb-3 border-b border-slate-850 flex-wrap gap-2">
                                <span className={`text-[10px] font-black font-mono px-2.5 py-1 rounded-lg ${
                                  ep.method === 'GET' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                  ep.method === 'POST' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' :
                                  'bg-rose-500/10 text-rose-450 border border-rose-500/20'
                                }`}>
                                  {ep.method}
                                </span>
                                <span className="text-xs font-bold text-slate-200 font-mono">{ep.path}</span>
                              </div>

                              <p className="text-[11px] text-slate-350 leading-relaxed">{ep.description}</p>

                              {/* Payloads */}
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                                {ep.requestBody && ep.requestBody !== 'null' && (
                                  <div className="space-y-1.5">
                                    <span className="text-[9px] font-bold text-slate-450 uppercase tracking-wider font-mono">
                                      Request Payload
                                    </span>
                                    <pre className="bg-slate-950 p-3 rounded-xl border border-slate-850 text-[10px] text-indigo-300 overflow-auto font-mono max-h-40 leading-tight">
                                      {ep.requestBody}
                                    </pre>
                                  </div>
                                )}
                                {ep.responseBody && (
                                  <div className="space-y-1.5">
                                    <span className="text-[9px] font-bold text-slate-450 uppercase tracking-wider font-mono">
                                      Response Payload
                                    </span>
                                    <pre className="bg-slate-950 p-3 rounded-xl border border-slate-850 text-[10px] text-emerald-300 overflow-auto font-mono max-h-40 leading-tight">
                                      {ep.responseBody}
                                    </pre>
                                  </div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* SCALING TAB */}
                      {activeTab === 'scaling' && design.scalingParsed && (
                        <div className="space-y-4">
                          {design.scalingParsed.strategies?.map((strat, idx) => (
                            <div key={idx} className="glass-card p-6 rounded-2xl border border-slate-905 flex items-start space-x-4">
                              <div className="bg-gradient-to-tr from-indigo-500 to-cyan-500 p-2 rounded-xl text-white flex-shrink-0 mt-0.5">
                                <Layers className="h-4.5 w-4.5" />
                              </div>
                              <div className="space-y-1 text-left">
                                <h4 className="text-sm font-bold text-slate-100 leading-snug">{strat.title}</h4>
                                <p className="text-xs text-slate-350 leading-relaxed font-sans">{strat.details}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* TECH STACK TAB */}
                      {activeTab === 'tech' && design.techParsed && (
                        <div className="glass-card p-6 rounded-3xl border border-slate-900 space-y-6">
                          <h3 className="text-base font-bold text-slate-100 border-b border-slate-850 pb-3">
                            Hardware & Software Architecture
                          </h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {Object.entries(design.techParsed).map(([key, value]) => (
                              <div key={key} className="bg-slate-950/40 p-4 rounded-xl border border-slate-850 flex flex-col items-start text-left">
                                <span className="text-[9px] font-bold text-slate-450 uppercase tracking-wider font-mono mb-2">
                                  {key.replace(/([A-Z])/g, ' $1').trim()}
                                </span>
                                <span className="text-xs font-bold text-indigo-300 font-mono">
                                  {value}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* FLOW DIAGRAM TAB */}
                      {activeTab === 'diagram' && (
                        <MermaidViewer chart={design.diagramMermaidCode} />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeneratorPage;
