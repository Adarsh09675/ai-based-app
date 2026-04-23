import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import Layout from "../components/Layout";
import { motion } from "framer-motion";
import { Save, X, Type, Tag, AlignLeft, Send } from "lucide-react";

export default function Editor() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const [loading, setLoading] = useState(false);
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/articles", {
        title,
        content,
        tags: tags.split(",").map((t) => t.trim()).filter(t => t),
      });
      navigate("/dashboard");
    } catch (err) {
      alert("Failed to save article");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-3xl mx-auto"
      >
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold tracking-tight">New Article</h1>
          <button 
            onClick={() => navigate("/dashboard")}
            className="p-2 hover:bg-white/5 rounded-xl transition-colors text-slate-400 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="glass-card p-8 space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400 ml-1 flex items-center gap-2">
                <Type className="w-4 h-4" /> Article Title
              </label>
              <input
                type="text"
                placeholder="Enter a compelling title..."
                className="input-field text-xl font-bold text-white placeholder:text-slate-600"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400 ml-1 flex items-center gap-2">
                <Tag className="w-4 h-4" /> Tags (comma separated)
              </label>
              <input
                type="text"
                placeholder="AI, Machine Learning, Research..."
                className="input-field"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-400 ml-1 flex items-center gap-2">
                <AlignLeft className="w-4 h-4" /> Content
              </label>
              <textarea
                placeholder="Start writing your intelligence..."
                className="input-field min-h-[400px] resize-none leading-relaxed"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-4">
            <button 
              type="button" 
              onClick={() => navigate("/dashboard")}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={loading}
              className="btn-primary flex items-center gap-2 px-10"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Publish Intelligence <Send className="w-4 h-4" /></>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </Layout>
  );
}
