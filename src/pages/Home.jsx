import { useState } from "react";
import usePosts from "../hooks/usePosts";
import Loader from "../components/Loader";
import PostTable from "../components/PostTable";
import Modal from "../components/Modal";
import PostForm from "../components/PostForm";
import { Link } from "react-router-dom";

export default function Home() {
  const {
    paginated, loading, error, query, setQuery,
    page, totalPages, next, prev,
    updatePost, deletePost
  } = usePosts();

  const [editPost, setEditPost] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [saving, setSaving] = useState(false);

  async function handleEditSubmit(data) {
    setSaving(true);
    try {
      await updatePost(editPost.id, data);
      setEditPost(null);
    } catch (e) {
      alert(e.message);
    } finally {
      setSaving(false);
    }
  }

  async function confirmDelete() {
    if (!deleting) return;
    try {
      await deletePost(deleting.id);
      setDeleting(null);
    } catch (e) {
      alert(e.message);
    }
  }

  return (
    <div className="max-w-5xl mx-auto p-4">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Gestor de Posts</h1>
        <Link
          to="/nuevo"
          className="bg-green-600 text-white px-4 py-2 rounded-lg"
        >
          Añadir
        </Link>
      </header>

      <div className="flex items-center gap-3 mb-4">
        <input
          placeholder="Buscar por título…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full md:max-w-md border rounded-lg px-3 py-2"
        />
        <span className="text-xs text-gray-500">Página {page} / {totalPages}</span>
      </div>

      {loading && <Loader />}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && (
        <>
          <PostTable
            posts={paginated}
            onEdit={(p) => setEditPost(p)}
            onDelete={(p) => setDeleting(p)}
          />

          <div className="mt-4 flex gap-2">
            <button onClick={prev} className="px-3 py-1 rounded border">Anterior</button>
            <button onClick={next} className="px-3 py-1 rounded border">Siguiente</button>
          </div>
        </>
      )}

      {/* Modal Editar */}
      <Modal open={!!editPost} onClose={() => setEditPost(null)} title="Editar post">
        {editPost && (
          <PostForm
            initial={{ title: editPost.title, body: editPost.body }}
            onSubmit={handleEditSubmit}
            submitting={saving}
          />
        )}
      </Modal>

      {/* Modal Confirmación */}
      <Modal open={!!deleting} onClose={() => setDeleting(null)} title="Confirmar eliminación">
        <p className="text-sm text-gray-600">
          ¿Seguro que deseas eliminar el post <strong>#{deleting?.id}</strong>?
        </p>
        <div className="mt-4 flex justify-end gap-2">
          <button onClick={() => setDeleting(null)} className="px-3 py-1 rounded border">
            Cancelar
          </button>
          <button onClick={confirmDelete} className="px-3 py-1 rounded border border-red-300 text-red-600 hover:bg-red-50">
            Eliminar
          </button>
        </div>
      </Modal>
    </div>
  );
}
