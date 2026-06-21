import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { systemService } from '../services/systemService';
import { Cpu, History, Bookmark, TrendingUp, Search, Trash2, ExternalLink, Layers, Activity, Sparkles, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const DashboardPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [history, setHistory] = useState([]);
  const [stats, setStats] = useState({ totalGenerated: 0, savedDesigns: 0, recentActivityCount: 0 });
  const [recentSearches, setRecentSearches] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSaved, setFilterSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [historyData, statsData, searchesData] = await Promise.all([
        systemService.getHistory(),
        systemService.getStats(),
        systemService.getRecentSearches()
      ]);
      setHistory(historyData);
      setStats(statsData);
      setRecentSearches(searchesData);
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleToggleSave = async (id, e) => {
    e.stopPropagation(); // Avoid triggering card navigation
    try {
      await systemService.toggleSave(id);
      fetchDashboardData();
    } catch (err) {
      console.error('Failed to toggle save:', err);
    }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this system design?')) return;
    try {
      await systemService.delete(id);
      fetchDashboardData();
    } catch (err) {
      console.error('Failed to delete system:', err);
    }
  };

  const handleTemplateClick = (topic) => {
    navigate(`/generator?topic=${encodeURIComponent(topic)}&difficulty=Advanced&scale=Massive Scale&type=High Level Design`);
  };

  const filteredHistory = history.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSaved = !filterSaved || item.saved;
    return matchesSearch && matchesSaved;
  });

  const templates = [
    { title: "Design Instagram", subtitle: "Image feed & sharded storage", topic: "Instagram" },
    { title: "Design WhatsApp", subtitle: "Chat sockets & message queue", topic: "WhatsApp" },
    { title: "Design YouTube", subtitle: "Video transcoding & CDN edge", topic: "YouTube" },
    { title: "Design Uber", subtitle: "Geospatial queries & dispatcher", topic: "Uber" }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 pb-16 selection:bg-indigo-500 selection:text-white">
      {/* Dashboard Top Spacing */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-900 pb-6">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-100">
              Welcome back, <span className="text-gradient">{user?.name}</span>!
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Explore your system design history, metrics, and start generating new cloud architectures.
            </p>
          </div>
          <Link
            to="/generator"
            className="inline-flex items-center space-x-2 py-3 px-5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm transition-all shadow-glow hover:shadow-glow-hover cursor-pointer w-fit"
          >
            <Plus className="h-4.5 w-4.5" />
            <span>Generate New System</span>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="glass-card p-6 rounded-2xl border border-slate-900 relative overflow-hidden group shadow-lg flex items-center justify-between">
            <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/5 rounded-full blur-xl" />
            <div className="space-y-1">
              <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">Total Generated</span>
              <h3 className="text-3xl font-black text-slate-100">{stats.totalGenerated}</h3>
            </div>
            <div className="bg-indigo-500/10 p-3 rounded-xl border border-indigo-500/20 text-indigo-300">
              <Layers className="h-6 w-6" />
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-slate-900 relative overflow-hidden group shadow-lg flex items-center justify-between">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-xl" />
            <div className="space-y-1">
              <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">Saved Designs</span>
              <h3 className="text-3xl font-black text-slate-100">{stats.savedDesigns}</h3>
            </div>
            <div className="bg-emerald-500/10 p-3 rounded-xl border border-emerald-500/20 text-emerald-300">
              <Bookmark className="h-6 w-6" />
            </div>
          </div>

          <div className="glass-card p-6 rounded-2xl border border-slate-900 relative overflow-hidden group shadow-lg flex items-center justify-between">
            <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-xl" />
            <div className="space-y-1">
              <span className="text-xs font-semibold tracking-wider text-slate-400 uppercase">Search Logs</span>
              <h3 className="text-3xl font-black text-slate-100">{stats.recentActivityCount}</h3>
            </div>
            <div className="bg-cyan-500/10 p-3 rounded-xl border border-cyan-500/20 text-cyan-300">
              <Activity className="h-6 w-6" />
            </div>
          </div>
        </div>

        {/* Quick Templates */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <Sparkles className="h-4.5 w-4.5 text-indigo-400" />
            <h2 className="text-lg font-bold text-slate-100">Quick Templates</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {templates.map((temp, idx) => (
              <button
                key={idx}
                onClick={() => handleTemplateClick(temp.topic)}
                className="glass-card p-5 rounded-2xl border border-slate-900/60 text-left transition-all duration-300 hover:border-indigo-500/40 hover:shadow-glow hover:-translate-y-0.5 group cursor-pointer"
              >
                <h4 className="text-sm font-bold text-slate-100 group-hover:text-indigo-300 transition-colors">
                  {temp.title}
                </h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-tight font-mono">
                  {temp.subtitle}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* History Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main List Column */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Filter and Search Bar */}
            <div className="flex flex-col sm:flex-row items-center gap-4 bg-slate-900/40 p-4 rounded-2xl border border-slate-900">
              <div className="relative w-full flex-grow">
                <Search className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search generated systems (e.g. URL Shortener)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-850 rounded-xl py-2 pl-9 pr-4 text-xs text-slate-200 placeholder-slate-650 focus:outline-none focus:border-indigo-500/80 transition-all font-mono"
                />
              </div>
              <div className="flex items-center space-x-2 w-full sm:w-auto flex-shrink-0">
                <button
                  onClick={() => setFilterSaved(!filterSaved)}
                  className={`w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                    filterSaved
                      ? 'bg-emerald-600/20 border-emerald-500/30 text-emerald-300'
                      : 'bg-slate-800 border-slate-700 text-slate-300 hover:text-slate-100'
                  }`}
                >
                  {filterSaved ? 'Showing Saved' : 'Filter Saved Only'}
                </button>
              </div>
            </div>

            {/* Designs Grid */}
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20 space-y-4">
                <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-500"></div>
                <span className="text-xs text-slate-400 font-mono">Loading archived records...</span>
              </div>
            ) : filteredHistory.length === 0 ? (
              <div className="glass-card p-12 rounded-3xl border border-slate-900 text-center space-y-4">
                <Layers className="h-10 w-10 text-slate-600 mx-auto" />
                <div>
                  <h3 className="text-base font-bold text-slate-100">No system designs found</h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs mx-auto">
                    {searchQuery ? "We couldn't find matches for your search keywords." : "Describe and generate your very first system architecture design!"}
                  </p>
                </div>
                {!searchQuery && (
                  <Link
                    to="/generator"
                    className="inline-flex items-center space-x-1 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs transition-all shadow-glow"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Generate Now</span>
                  </Link>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredHistory.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => navigate(`/generator?id=${item.id}`)}
                    className="glass-card p-5 rounded-2xl border border-slate-900/60 transition-all duration-300 hover:border-indigo-500/40 hover:shadow-glow hover:-translate-y-0.5 group cursor-pointer relative text-left"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-bold text-slate-100 text-sm group-hover:text-indigo-300 transition-colors leading-tight">
                        {item.title}
                      </h4>
                      <div className="flex space-x-1">
                        <button
                          onClick={(e) => handleToggleSave(item.id, e)}
                          className={`p-1.5 rounded-lg border transition-all cursor-pointer ${
                            item.saved
                              ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                              : 'bg-slate-800 border-slate-700/50 text-slate-450 hover:text-slate-200'
                          }`}
                          title={item.saved ? 'Unsave Design' : 'Save Design'}
                        >
                          <Bookmark className="h-3.5 w-3.5" fill={item.saved ? "currentColor" : "none"} />
                        </button>
                        <button
                          onClick={(e) => handleDelete(item.id, e)}
                          className="p-1.5 rounded-lg bg-slate-850 hover:bg-rose-500/10 border border-slate-750/30 hover:border-rose-500/20 text-slate-450 hover:text-rose-400 transition-all cursor-pointer animate-in fade-in"
                          title="Delete Design"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    <p className="text-[10px] text-slate-400 font-mono">
                      Generated: {new Date(item.createdAt).toLocaleDateString()}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      <span className="text-[9px] font-bold font-mono px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 border border-indigo-500/15">
                        {item.difficulty}
                      </span>
                      <span className="text-[9px] font-bold font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/15">
                        {item.trafficScale}
                      </span>
                      <span className="text-[9px] font-bold font-mono px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/15">
                        {item.systemType}
                      </span>
                    </div>

                    <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <ExternalLink className="h-3.5 w-3.5 text-indigo-400" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Activity Logs Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="glass-card p-6 rounded-2xl border border-slate-900 space-y-4">
              <div className="flex items-center space-x-2 pb-3 border-b border-slate-850">
                <History className="h-4.5 w-4.5 text-indigo-400" />
                <h3 className="text-sm font-bold text-slate-100">Recent Queries</h3>
              </div>
              {recentSearches.length === 0 ? (
                <p className="text-xs text-slate-500 italic py-2 text-center">No search history logs</p>
              ) : (
                <ul className="space-y-2">
                  {recentSearches.map((search, idx) => (
                    <li
                      key={idx}
                      onClick={() => handleTemplateClick(search)}
                      className="flex items-center justify-between p-2 rounded-xl bg-slate-950/40 hover:bg-slate-900 border border-slate-850/60 hover:border-slate-800 transition-all text-left text-xs text-slate-300 cursor-pointer font-mono group"
                    >
                      <span className="group-hover:text-indigo-300 truncate max-w-[150px]">{search}</span>
                      <TrendingUp className="h-3 w-3 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
