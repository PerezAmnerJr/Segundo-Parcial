import { useState } from "react";

export default function PostForm({ initial = { title: "", body: "" }, onSubmit, submitting }) {
  const [title, setTitle] = useState(initial.title);
  const [body, setBody] = useState(initial.body);
  const [touched, setTouched] = useState(false);

  const titleError = !title.trim() ? "El título es requerido" : "";

  function handleSubmit(e) {
    e.preventDefault();
    setTouched(true);
    if (titleError) return;
    onSubmit?.({ title, body });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">Título *</label>
        <input
          className={`w-full rounded-lg border px-3 py-2 outline-none focus:ring ${touched && titleError ? "border-red-500" : "border-gray-300"}`}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onBlur={() => setTouched(true)}
          placeholder="Escribe el título"
        />
        {touched && titleError && <p className="mt-1 text-xs text-red-600">{titleError}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium mb-1">Contenido</label>
        <textarea
          className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:ring min-h-[120px]"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Escribe el contenido"
        />
      </div>

      <div className="flex justify-end gap-2">
        <button
          type="submit"
          disabled={submitting}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg disabled:opacity-60"
        >
          {submitting ? "Guardando…" : "Guardar"}
        </button>
      </div>
    </form>
  );
}
