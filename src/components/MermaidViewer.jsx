import React, { useEffect, useState, useRef } from 'react';
import mermaid from 'mermaid';
import { ZoomIn, ZoomOut, RotateCcw, Copy, Check, Download } from 'lucide-react';

mermaid.initialize({
  startOnLoad: false,
  theme: 'dark',
  securityLevel: 'loose',
  fontFamily: 'Outfit, Inter, sans-serif',
  themeVariables: {
    background: '#0f172a',
    primaryColor: '#4f46e5',
    primaryTextColor: '#f8fafc',
    primaryBorderColor: '#818cf8',
    lineColor: '#6366f1',
    secondaryColor: '#0d9488',
    tertiaryColor: '#1e293b'
  }
});

const MermaidViewer = ({ chart }) => {
  const [svg, setSvg] = useState('');
  const [error, setError] = useState(null);
  const [scale, setScale] = useState(1);
  const [copied, setCopied] = useState(false);
  const [isLightTheme, setIsLightTheme] = useState(() => document.documentElement.classList.contains('light'));
  const viewerRef = useRef(null);

  // Monitor document theme modifications
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsLightTheme(document.documentElement.classList.contains('light'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!chart) return;
    
    // Reconfigure Mermaid styles on-the-fly
    mermaid.initialize({
      startOnLoad: false,
      theme: isLightTheme ? 'default' : 'dark',
      securityLevel: 'loose',
      fontFamily: 'Outfit, Inter, sans-serif',
      themeVariables: isLightTheme ? {
        background: '#ffffff',
        primaryColor: '#4f46e5',
        primaryTextColor: '#0f172a',
        primaryBorderColor: '#818cf8',
        lineColor: '#4f46e5',
        secondaryColor: '#0d9488',
        tertiaryColor: '#f8fafc',
        actorTextColor: '#0f172a'
      } : {
        background: '#0f172a',
        primaryColor: '#4f46e5',
        primaryTextColor: '#f8fafc',
        primaryBorderColor: '#818cf8',
        lineColor: '#6366f1',
        secondaryColor: '#0d9488',
        tertiaryColor: '#1e293b',
        actorTextColor: '#f8fafc'
      }
    });

    const id = `mermaid-render-${Math.floor(Math.random() * 1000000)}`;
    setError(null);

    // Clean up older temporary DOM injection nodes that mermaid may leave behind
    const oldNode = document.getElementById(id);
    if (oldNode) oldNode.remove();

    // Render Mermaid code
    try {
      mermaid.render(id, chart)
        .then(({ svg }) => {
          setSvg(svg);
        })
        .catch((err) => {
          console.error('Mermaid render error:', err);
          setError('We could not render the flowchart due to a syntax issue. Click "Copy Code" to inspect or edit the markup.');
        });
    } catch (e) {
      setError('System visualization error occurred.');
    }
  }, [chart, isLightTheme]);

  const handleZoomIn = () => setScale((prev) => Math.min(prev + 0.15, 2));
  const handleZoomOut = () => setScale((prev) => Math.max(prev - 0.15, 0.5));
  const handleResetZoom = () => setScale(1);

  const handleCopyCode = () => {
    navigator.clipboard.writeText(chart);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadSVG = () => {
    if (!svg) return;
    const blob = new Blob([svg], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `system-architecture-${Date.now()}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center p-8 bg-slate-900/40 rounded-2xl border border-rose-500/20 text-center">
        <p className="text-rose-400 font-semibold mb-4">{error}</p>
        <button
          onClick={handleCopyCode}
          className="flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-indigo-500/50 text-slate-300 hover:text-slate-100 transition-all cursor-pointer"
        >
          {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
          <span>{copied ? 'Copied Raw Code!' : 'Copy Mermaid Code'}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col space-y-4">
      {/* Controls Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900/60 p-3 rounded-2xl border border-slate-800/80 no-print">
        <div className="flex items-center space-x-2">
          <button
            onClick={handleZoomIn}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-indigo-600/20 text-slate-300 hover:text-indigo-200 border border-slate-700/50 hover:border-indigo-500/30 transition-all cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          <button
            onClick={handleZoomOut}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-indigo-600/20 text-slate-300 hover:text-indigo-200 border border-slate-700/50 hover:border-indigo-500/30 transition-all cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <button
            onClick={handleResetZoom}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-indigo-600/20 text-slate-300 hover:text-indigo-200 border border-slate-700/50 hover:border-indigo-500/30 transition-all cursor-pointer"
            title="Reset Zoom"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          <span className="text-xs text-slate-400 font-mono pl-1">
            {Math.round(scale * 100)}%
          </span>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleDownloadSVG}
            className="flex items-center space-x-1.5 px-3 py-1.8 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-indigo-600/20 text-slate-300 hover:text-indigo-200 border border-slate-700/50 hover:border-indigo-500/30 transition-all cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download SVG</span>
          </button>
          <button
            onClick={handleCopyCode}
            className="flex items-center space-x-1.5 px-3 py-1.8 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-indigo-600/20 text-slate-300 hover:text-indigo-200 border border-slate-700/50 hover:border-indigo-500/30 transition-all cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'Copied!' : 'Copy Code'}</span>
          </button>
        </div>
      </div>

      {/* Render Canvas */}
      <div className="overflow-auto bg-slate-900/40 rounded-3xl border border-slate-800/80 p-8 flex items-center justify-center min-h-[400px] shadow-inner relative group">
        <div 
          ref={viewerRef}
          className="transition-transform duration-200 ease-out origin-center"
          style={{ transform: `scale(${scale})` }}
          dangerouslySetInnerHTML={{ __html: svg }}
        />
      </div>
    </div>
  );
};

export default MermaidViewer;
