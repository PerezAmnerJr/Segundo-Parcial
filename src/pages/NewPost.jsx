import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import PostForm from "../components/PostForm";
import { usePostsContext } from "../context/PostsContext";

export default function NewPost() {
  const { createPost } = usePostsContext();
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(data) {
    setSaving(true);
    try {
      await createPost(data);          // Optimistic UI en el contexto
      navigate("/");                   // volver y lista actualizada
    } catch (e) {
      alert(e.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-4">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Nuevo Post</h1>
        <Link to="/" className="px-3 py-1 rounded border">Volver</Link>
      </header>
      <PostForm onSubmit={handleSubmit} submitting={saving} />
    </div>
  );
}
