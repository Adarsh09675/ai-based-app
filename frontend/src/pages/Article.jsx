import { useEffect, useState } from "react";
import api from "../api/api";
import { useParams } from "react-router-dom";

export default function Article() {
  const { id } = useParams();
  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get(`/articles/${id}`).then(res => setArticle(res.data));
  }, []);

  const summarize = async () => {
    setLoading(true);
    const { data } = await api.post(`/articles/${id}/summarize`);
    setArticle({ ...article, summary: data.summary });
    setLoading(false);
  };

  if (!article) return <p>Loading...</p>;

  return (
    <div style={{ padding: 30 }}>
      <h2>{article.title}</h2>
      <p>{article.content}</p>

      <button onClick={summarize} disabled={loading}>
        {loading ? "Summarizing..." : "Summarize"}
      </button>

      {article.summary && (
        <>
          <h3>Summary</h3>
          <p>{article.summary}</p>
        </>
      )}
    </div>
  );
}
