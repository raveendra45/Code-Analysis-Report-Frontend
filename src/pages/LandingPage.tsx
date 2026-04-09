import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, BarChart3, Lock, FileCode2, ArrowRight } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#0a0b10] text-[#f8fafc] selection:bg-primary overflow-x-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-secondary/10 rounded-full blur-[150px] animate-pulse delay-700" />
      </div>

      {/* Navigation */}
      <nav className="container relative z-10 py-8 flex justify-between items-center px-6">
        <div className="flex items-center gap-3">
           <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-secondary flex-center shadow-glow">
             <ShieldCheck className="text-white w-6 h-6" />
           </div>
           <span className="font-outfit font-bold text-2xl tracking-tighter">Inspector</span>
        </div>
        
        <div className="flex items-center gap-8">
           <div className="hidden md:flex gap-8 text-sm font-medium text-text-muted">
              <a href="#features" className="hover:text-white transition-colors">Features</a>
              <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
              <a href="#docs" className="hover:text-white transition-colors">Documentation</a>
           </div>
           <div className="h-4 w-px bg-white/10 hidden md:block" />
           <Link to="/login" className="text-sm font-semibold hover:text-primary transition-colors">Sign In</Link>
           <Link to="/register" className="btn-primary py-2 text-sm shadow-glow">Start for Free</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="container relative z-10 pt-20 pb-32 px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            <div className="badge badge-info mb-6 inline-flex border-primary/20 bg-primary/5 text-primary tracking-widest font-bold">
               Professional Code Auditing
            </div>
            <h1 className="text-6xl lg:text-7xl font-bold font-outfit leading-[0.95] mb-8 bg-gradient-to-br from-white via-white to-white/40 bg-clip-text text-transparent">
              Elevate Your <br />
              <span className="text-primary">Spring Boot</span> <br />
              Code Quality
            </h1>
            <p className="text-text-muted text-lg lg:text-xl max-w-xl mb-10 leading-relaxed font-inter">
               Automate your architectural reviews with 20+ specialized rules. Detect security flaws, performance bottlenecks, and quality issues instantly.
            </p>
            
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
               <Link to="/register" className="btn-primary px-8 flex items-center gap-2 text-lg">
                  Get Started <ArrowRight className="w-5 h-5" />
               </Link>
               <button className="btn-secondary px-8 flex items-center gap-2 text-lg border-[#ffffff15]">
                  <FileCode2 className="w-5 h-5" /> View Docs
               </button>
            </div>

            <div className="mt-12 flex flex-wrap justify-center lg:justify-start items-center gap-8 text-text-dim text-sm font-semibold uppercase tracking-widest">
               <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-accent" /> Virtual Threads Ready</div>
               <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-primary" /> OWASP Top 10</div>
               <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-secondary" /> AWS S3 Integration</div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 relative"
          >
            {/* Main Hero Image / Card Representation */}
            <div className="glass rounded-[40px] p-2 border border-[#ffffff10] shadow-[0_40px_100px_rgba(0,0,0,0.5)]">
               <div className="bg-[#0f1118] rounded-[36px] p-8 aspect-[1.2/1] overflow-hidden relative">
                  {/* Mock Workspace Content */}
                  <div className="space-y-6 opacity-40">
                     <div className="h-6 w-1/3 bg-white/5 rounded-full" />
                     <div className="grid grid-cols-3 gap-6">
                        <div className="h-24 glass rounded-3xl" />
                        <div className="h-24 glass rounded-3xl" />
                        <div className="h-24 glass rounded-3xl" />
                     </div>
                     <div className="h-4 w-full bg-white/5 rounded-full" />
                     <div className="h-4 w-5/6 bg-white/5 rounded-full" />
                     <div className="h-4 w-4/6 bg-white/5 rounded-full" />
                  </div>
                  
                  {/* Floating Action Card */}
                  <motion.div 
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass-bright p-8 rounded-[32px] w-4/5 shadow-glow border border-primary/20 backdrop-blur-2xl"
                  >
                     <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-3">
                           <div className="w-8 h-8 rounded-lg bg-accent/20 flex-center">
                              <Zap className="w-4 h-4 text-accent" />
                           </div>
                           <span className="font-bold text-sm tracking-tight">Security Audit</span>
                        </div>
                        <span className="badge badge-accent">96 Score</span>
                     </div>
                     <div className="space-y-3">
                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                           <motion.div initial={{ width: 0 }} animate={{ width: '96%' }} transition={{ duration: 1.5, delay: 1 }} className="h-full bg-gradient-to-r from-primary to-accent" />
                        </div>
                        <p className="text-[10px] text-text-dim uppercase tracking-widest font-bold">Scanning project_v24_prod.zip...</p>
                     </div>
                  </motion.div>
               </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Feature Section */}
      <section id="features" className="container py-32 px-6">
        <div className="text-center mb-20">
           <h2 className="text-4xl lg:text-5xl font-bold font-outfit mb-6">Built for Modern Java Teams</h2>
           <p className="text-text-muted max-w-2xl mx-auto text-lg leading-relaxed">
             Everything you need to ensure your Spring Boot services are secure, fast, and maintainable before they ever touch production.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {[
             { title: 'Security First', desc: 'Detect OWASP vulnerabilities, hardcoded secrets, and insecure configurations automatically.', icon: Lock, col: 'group-hover:text-danger bg-danger/10' },
             { title: 'Performance Audit', desc: 'Find N+1 query leaks, large fetch sizes, and memory bottlenecks using static analysis.', icon: BarChart3, col: 'group-hover:text-primary bg-primary/10' },
             { title: 'Spring Best Practices', desc: 'Enforce dependency injection patterns and Transactional integrity across your services.', icon: FileCode2, col: 'group-hover:text-accent bg-accent/10' }
           ].map(f => (
             <div key={f.title} className="glass p-10 rounded-[32px] border border-[#ffffff08] hover-glow group">
                <div className={`w-14 h-14 rounded-2xl flex-center mb-8 transition-colors ${f.col}`}>
                   <f.icon className="w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold font-outfit mb-4">{f.title}</h3>
                <p className="text-text-muted leading-relaxed">{f.desc}</p>
             </div>
           ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="container py-32 px-6">
         <div className="glass-bright rounded-[48px] p-16 lg:p-24 text-center relative overflow-hidden border border-[#ffffff10]">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
            <h2 className="text-5xl lg:text-6xl font-bold font-outfit mb-8 relative z-10">Ready to Inspect?</h2>
            <p className="text-text-muted text-xl max-w-xl mx-auto mb-12 relative z-10">Join professionals using Spring Inspector to ship better code faster.</p>
            <div className="flex flex-center gap-6 relative z-10">
               <Link to="/register" className="btn-primary px-10 text-lg">Start Free Scan</Link>
               <Link to="/login" className="btn-secondary px-10 text-lg">Sign In</Link>
            </div>
         </div>
      </section>
    </div>
  );
};

export default LandingPage;
