import { motion } from "framer-motion";
import { MoveRight, Brain, Sparkles, Shield, Rocket } from "lucide-react";
import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#0a0a0c] overflow-hidden">
      {/* Navbar for Landing */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-[#0a0a0c]/50 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <Brain className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight">AI Knowledge Hub</span>
          </div>
          <div className="flex items-center gap-6">
            <Link to="/login" className="text-slate-400 hover:text-white transition-colors">Login</Link>
            <Link to="/register" className="btn-primary">Get Started</Link>
          </div>
        </div>
      </nav>

      <main className="pt-32 pb-20">
        {/* Hero Section */}
        <section className="max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-8">
              <Sparkles className="w-4 h-4" />
              <span>Next generation knowledge management</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-bold mb-8 tracking-tight leading-[1.1]">
              Elevate Your Knowledge <br />
              <span className="gradient-text">Powered by AI.</span>
            </h1>
            <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
              Synthesize, organize, and secure your articles with state-of-the-art AI. 
              The ultimate hub for researchers, writers, and knowledge seekers.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/register" className="btn-primary px-8 py-4 text-lg flex items-center gap-2 group">
                Try it for Free <MoveRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="btn-secondary px-8 py-4 text-lg">
                Watch Demo
              </button>
            </div>
          </motion.div>

          {/* Abstract background elements */}
          <div className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute top-1/2 -right-20 w-80 h-80 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />
        </section>

        {/* Features Grid */}
        <section className="max-w-7xl mx-auto px-6 mt-40">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Brain className="w-6 h-6 text-indigo-400" />}
              title="AI Summarization"
              description="Instantly condense long articles into executable insights using Google Gemini AI models."
            />
            <FeatureCard 
              icon={<Shield className="w-6 h-6 text-purple-400" />}
              title="Secure RBAC"
              description="Enterprise-grade Role Based Access Control. Keep your data private and access controlled."
            />
            <FeatureCard 
              icon={<Rocket className="w-6 h-6 text-pink-400" />}
              title="Instant Publishing"
              description="A seamless editor and publishing workflow designed for speed and clarity."
            />
          </div>
        </section>
      </main>
    </div>
  );
}

function FeatureCard({ icon, title, description }) {
  return (
    <div className="glass-card p-8 group hover:bg-white/[0.05] transition-colors">
      <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-4">{title}</h3>
      <p className="text-slate-400 leading-relaxed">
        {description}
      </p>
    </div>
  );
}
