import { useEffect, useState, useContext } from "react";
import api from "../api/api";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const [articles, setArticles] = useState([]);
  const { user, logout } = useContext(AuthContext);

  useEffect(() => {
    api.get("/articles").then(res => setArticles(res.data));
  }, []);

  return (
    <div style={{ padding: 30 }}>
      <h2>AI Knowledge Hub</h2>
      <p>Welcome {user.name} ({user.role})</p>
      <button onClick={logout}>Logout</button>
      <br/><br/>
      <Link to="/editor">➕ Add Article</Link>

      <hr/>

      {articles.map(a => (
        <div key={a._id} style={{ border:"1px solid gray", padding:10, margin:10 }}>
          <h3>{a.title}</h3>
          <p>{a.tags?.join(", ")}</p>
          <Link to={`/article/${a._id}`}>View</Link>

          {user.role === "admin" && (
            <button style={{ marginLeft: 10 }} onClick={async () => {
              await api.delete(`/articles/${a._id}`);
              setArticles(articles.filter(x => x._id !== a._id));
            }}>
              Delete
            </button>
          )}
        </div>
      ))}
    </div>
  );
}
