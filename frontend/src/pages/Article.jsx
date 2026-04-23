import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import Layout from "../components/Layout";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Sparkles, Trash2, Edit3, Calendar, Tag, BrainCircuit } from "lucide-react";

export default function Article() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  
  const [article, setArticle] = useState(null);
  const [summarizing, setSummarizing] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    api.get(`/articles/${id}`).then((res) => setArticle(res.data));
  }, [id]);

  const handleSummarize = async () => {
    setSummarizing(true);
    try {
      const res = await api.post(`/articles/${id}/summarize`);
      setArticle({ ...article, summary: res.data.summary });
    } catch (err) {
      alert("Summarization failed");
    } finally {
      setSummarizing(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this intelligence?")) return;
    setDeleting(true);
    try {
      await api.delete(`/articles/${id}`);
      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
      setDeleting(false);
    }
  };

  if (!article) return (
    <Layout>
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
      </div>
    </Layout>
  );

  const isOwner = article.createdBy?._id === user?._id || user?.role === "admin";

  return (
    <Layout>
      <div className="max-w-4xl mx-auto space-y-8 pb-20">
        <button 
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" /> Back to Library
        </button>

        <header className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            {article.tags?.map((tag, i) => (
              <span key={i} className="flex items-center gap-1.5 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-slate-300">
                <Tag className="w-3 h-3" /> {tag}
              </span>
            ))}
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">{article.title}</h1>
          
          <div className="flex items-center justify-between py-6 border-y border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-600/20 rounded-full flex items-center justify-center text-indigo-400 font-bold border border-indigo-500/20">
                {article.createdBy?.name?.charAt(0) || "U"}
              </div>
              <div>
                <p className="text-sm font-semibold">{article.createdBy?.name || "Unknown Author"}</p>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <Calendar className="w-3 h-3" />
                  {new Date(article.createdAt).toLocaleDateString()}
                </div>
              </div>
            </div>

            {isOwner && (
              <button 
                onClick={handleDelete}
                className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
                disabled={deleting}
              >
                <Trash2 className="w-5 h-5" />
              </button>
            )}
          </div>
        </header>

        {/* AI Summary Section */}
        <AnimatePresence>
          {(article.summary || summarizing) && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card overflow-hidden border-indigo-500/20 bg-indigo-600/5"
            >
              <div className="p-1 px-6 bg-indigo-600/10 border-b border-indigo-500/10 flex items-center justify-between">
                <div className="flex items-center gap-2 text-indigo-400 py-3">
                  <BrainCircuit className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-widest">AI Synthesis</span>
                </div>
                {summarizing && (
                  <span className="flex items-center gap-2 text-[10px] font-bold text-indigo-400 animate-pulse">
                    PROCESSING <Sparkles className="w-3 h-3 animate-spin" />
                  </span>
                )}
              </div>
              <div className="p-6">
                {summarizing ? (
                  <div className="space-y-3">
                    <div className="h-3 w-full bg-indigo-400/10 rounded animate-pulse" />
                    <div className="h-3 w-5/6 bg-indigo-400/10 rounded animate-pulse" />
                    <div className="h-3 w-4/6 bg-indigo-400/10 rounded animate-pulse" />
                  </div>
                ) : (
                  <div className="text-indigo-100/90 leading-relaxed italic">
                    {article.summary}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <article className="prose prose-invert max-w-none">
          <div className="text-lg text-slate-300 leading-relaxed whitespace-pre-wrap">
            {article.content}
          </div>
        </article>

        {!article.summary && !summarizing && (
          <div className="flex justify-center pt-10">
            <button 
              onClick={handleSummarize}
              className="btn-primary py-4 px-8 flex items-center gap-3 shadow-xl shadow-indigo-600/20"
            >
              <Sparkles className="w-5 h-5" /> Summarize with AI
            </button>
          </div>
        )}
      </div>
    </Layout>
  );
}
