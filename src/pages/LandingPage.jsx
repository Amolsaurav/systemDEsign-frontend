import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Cpu, Zap, Database, Server, Share2, Shield, ArrowRight } from 'lucide-react';

const LandingPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 }
    }
  };

  const features = [
    {
      icon: Cpu,
      title: "Architecture Designer",
      desc: "Instantly draft high-level services, queues, databases, and client components for major cloud platforms.",
      color: "from-indigo-500 to-indigo-600"
    },
    {
      icon: Database,
      title: "SQL DB Schema Generator",
      desc: "Convert text descriptions into structural SQL table schemas, primary keys, relationships, and ER tables.",
      color: "from-cyan-500 to-cyan-600"
    },
    {
      icon: Zap,
      title: "REST API Compiler",
      desc: "Generate complete endpoints with request/response payloads and method badges (GET, POST, DELETE).",
      color: "from-emerald-500 to-emerald-600"
    },
    {
      icon: Server,
      title: "Scaling Strategist",
      desc: "Determine advanced scaling solutions, database replication, Redis caching, and rate limiting patterns.",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: Share2,
      title: "Interactive Diagrams",
      desc: "Compile functional, responsive architecture graphs using Mermaid.js with instant vector downloads.",
      color: "from-pink-500 to-pink-600"
    },
    {
      icon: Shield,
      title: "Save & Export Vault",
      desc: "Archive generated designs, bookmark favorite concepts, export to PDF layouts, or copy raw markups.",
      color: "from-rose-500 to-rose-600"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-950 overflow-hidden relative selection:bg-indigo-500 selection:text-white">
      {/* Background Neon Spot Glows */}
      <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-indigo-600/10 bg-glow-point" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-cyan-600/10 bg-glow-point" />
      
      {/* Landing Navbar */}
      <header className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between relative z-10">
        <div className="flex items-center space-x-2">
          <div className="bg-gradient-to-tr from-indigo-500 to-cyan-500 p-2 rounded-xl">
            <Cpu className="h-5 w-5 text-white animate-pulse" />
          </div>
          <span className="text-xl font-bold tracking-wider text-slate-100">System Blueprint</span>
        </div>
        <div className="flex items-center space-x-4">
          <Link 
            to="/login" 
            className="text-sm font-semibold text-slate-300 hover:text-slate-100 transition-colors py-2 px-4 rounded-xl hover:bg-slate-900/50"
          >
            Sign In
          </Link>
          <Link 
            to="/signup" 
            className="text-sm font-semibold bg-gradient-to-r from-indigo-500 to-cyan-500 text-white hover:from-indigo-600 hover:to-cyan-600 py-2 px-4.5 rounded-xl shadow-glow transition-all"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <motion.div 
            className="lg:col-span-7 space-y-6 text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center space-x-2 bg-indigo-500/10 border border-indigo-500/30 py-1.5 px-3 rounded-full text-xs font-semibold text-indigo-300">
              <Zap className="h-3.5 w-3.5" />
              <span>Next-Gen System Design Visualizer</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-extrabold text-slate-100 leading-tight font-sans tracking-tight">
              Design Systems <br />
              <span className="text-gradient">With AI Precision</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-400 max-w-xl">
              Describe any product—like Netflix, Uber, or a URL Shortener. Instantly generate relational database schemas, REST APIs, scaling strategies, and dynamic architecture diagrams suitable for deployment and resume portfolios.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link 
                to="/signup" 
                className="flex items-center space-x-2 py-3.5 px-6 rounded-2xl bg-indigo-600 text-white font-semibold hover:bg-indigo-700 shadow-glow hover:shadow-glow-hover transition-all cursor-pointer"
              >
                <span>Initialize Workspace</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link 
                to="/login" 
                className="py-3.5 px-6 rounded-2xl bg-slate-900 border border-slate-800 text-slate-300 font-semibold hover:text-slate-100 hover:bg-slate-800/80 transition-all cursor-pointer"
              >
                Explore Demo
              </Link>
            </div>
          </motion.div>

          {/* Right Graphical Flow Column */}
          <motion.div 
            className="lg:col-span-5 flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="w-full max-w-[400px] glass-card p-6 rounded-3xl animate-float relative">
              <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-cyan-500 blur-md animate-pulse" />
              <div className="border-b border-slate-800/80 pb-4 mb-6 flex justify-between items-center">
                <span className="text-xs font-semibold text-slate-400 font-mono">FLOWCHART_ENGINE.SYS</span>
                <div className="flex space-x-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                </div>
              </div>

              {/* Graphic Flow Representation */}
              <div className="space-y-6 relative">
                <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/50 flex items-center space-x-3">
                  <div className="bg-indigo-500/20 p-2 rounded-lg"><Zap className="h-4 w-4 text-indigo-400" /></div>
                  <span className="text-xs font-medium text-slate-200">Load Balancer (Ingress)</span>
                </div>
                <div className="w-0.5 h-6 bg-gradient-to-b from-indigo-500 to-cyan-500 mx-auto" />
                <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/50 flex items-center space-x-3">
                  <div className="bg-cyan-500/20 p-2 rounded-lg"><Cpu className="h-4 w-4 text-cyan-400" /></div>
                  <span className="text-xs font-medium text-slate-200">API Gateway / Auth Router</span>
                </div>
                <div className="w-0.5 h-6 bg-gradient-to-b from-cyan-500 to-emerald-500 mx-auto" />
                <div className="bg-slate-800/80 p-3 rounded-xl border border-slate-700/50 flex items-center space-x-3 justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="bg-emerald-500/20 p-2 rounded-lg"><Server className="h-4 w-4 text-emerald-400" /></div>
                    <span className="text-xs font-medium text-slate-200">Core Engine Service</span>
                  </div>
                  <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded font-mono">200 OK</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Feature Cards Grid */}
        <div className="mt-32 space-y-12">
          <div className="text-center space-y-3">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-100">Full-Stack Design Capabilities</h2>
            <p className="text-sm sm:text-base text-slate-400 max-w-xl mx-auto">
              We compile rich architectures, relational layouts, schemas, methods, and vectors dynamically inside a dark cloud ecosystem.
            </p>
          </div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
          >
            {features.map((feat, idx) => (
              <motion.div 
                key={idx}
                className="glass-card p-6 rounded-2xl border border-slate-850 flex flex-col text-left glass-card-hover group cursor-default"
                variants={itemVariants}
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${feat.color} flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300`}>
                  <feat.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-slate-100 mb-2">{feat.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed flex-grow">{feat.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Call to Action Banner */}
        <motion.div 
          className="mt-32 p-8 sm:p-12 rounded-3xl bg-gradient-to-tr from-slate-900 via-indigo-950/20 to-slate-900 border border-slate-800/80 text-center relative overflow-hidden group shadow-2xl"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-3xl" />
          
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-100 leading-tight">
            Ready to design your next <br className="sm:hidden" />
            <span className="text-gradient">production-grade system?</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-4 max-w-lg mx-auto">
            Archiving your system designs on a secure dashboard keeps your portfolio organized and ready to impress during interview preparations.
          </p>
          <div className="mt-8 flex justify-center">
            <Link 
              to="/signup" 
              className="flex items-center space-x-2 py-3 px-6 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 text-white font-semibold hover:opacity-90 shadow-glow transition-all cursor-pointer"
            >
              <span>Initialize App Free</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </main>

      <footer className="border-t border-slate-900 bg-slate-950/80 py-8 text-center text-xs text-slate-500 tracking-wide z-10 relative">
        <p>&copy; {new Date().getFullYear()} System Blueprint. Powered by React and Spring Boot, delivering optimized database design, streamlined API workflows, distributed caching, and clear architectural diagrams...</p>
      </footer>
    </div>
  );
};

export default LandingPage;
