import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";
import Layout from "../components/Layout";
import { motion } from "framer-motion";
import { FileText, Clock, Tag, ChevronRight, Search, Plus } from "lucide-react";

export default function Dashboard() {
  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/articles")
      .then((res) => {
        setArticles(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredArticles = articles.filter(a => 
    a.title.toLowerCase().includes(search.toLowerCase()) ||
    a.tags.some(t => t.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <Layout>
      <div className="space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">Knowledge Base</h1>
            <p className="text-slate-400">Explore and manage your AI-synthesized intelligence.</p>
          </div>
          
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search articles or tags..." 
              className="input-field pl-10"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </header>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map(i => (
              <div key={i} className="glass-card p-6 h-48 animate-pulse bg-white/5" />
            ))}
          </div>
        ) : filteredArticles.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArticles.map((article, index) => (
              <motion.div
                key={article._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={`/article/${article._id}`} className="block group">
                  <div className="glass-card p-6 h-full flex flex-col hover:bg-white/[0.05] hover:border-indigo-500/30 transition-all duration-300">
                    <div className="flex items-center gap-2 mb-4">
                      {article.tags.slice(0, 2).map((tag, i) => (
                        <span key={i} className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <h3 className="text-xl font-bold mb-3 group-hover:text-indigo-400 transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    
                    <p className="text-slate-400 text-sm mb-6 line-clamp-3 leading-relaxed flex-grow">
                      {article.content.substring(0, 150)}...
                    </p>

                    <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5 text-xs text-slate-500">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3 h-3" />
                        {new Date(article.createdAt).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1 text-indigo-400 font-medium">
                        Read More <ChevronRight className="w-3 h-3" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="glass-card p-20 text-center space-y-6">
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto">
              <FileText className="w-10 h-10 text-slate-600" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">No articles found</h2>
              <p className="text-slate-400">Get started by creating your first AI-powered knowledge entry.</p>
            </div>
            <Link to="/editor" className="btn-primary inline-flex items-center gap-2">
              <Plus className="w-5 h-5" /> Create Article
            </Link>
          </div>
        )}
      </div>
    </Layout>
  );
}
