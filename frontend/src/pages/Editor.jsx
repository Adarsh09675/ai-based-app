import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Editor() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("");
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    await api.post("/articles", {
      title,
      content,
      tags: tags.split(",")
    });
    navigate("/");
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>Create Article</h2>
      <form onSubmit={submit}>
        <input placeholder="Title" onChange={e=>setTitle(e.target.value)} /><br/><br/>
        <input placeholder="Tags (comma separated)" onChange={e=>setTags(e.target.value)} /><br/><br/>
        <textarea rows="8" placeholder="Content" onChange={e=>setContent(e.target.value)} /><br/><br/>
        <button>Create</button>
      </form>
    </div>
  );
}
