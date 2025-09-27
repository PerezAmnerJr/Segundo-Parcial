export default function PostTable({ posts, onEdit, onDelete }) {
  if (!posts.length) {
    return <p className="text-sm text-gray-500 py-6 text-center">No hay resultados.</p>;
  }

  return (
    <div className="overflow-x-auto border rounded-xl">
      <table className="min-w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="text-left p-3">ID</th>
            <th className="text-left p-3">Título</th>
            <th className="text-left p-3">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((p) => (
            <tr key={p.id} className="border-t">
              <td className="p-3">{p.id}</td>
              <td className="p-3">{p.title}</td>
              <td className="p-3">
                <div className="flex gap-2">
                  <button
                    className="px-3 py-1 rounded border hover:bg-gray-50"
                    onClick={() => onEdit?.(p)}
                  >
                    Editar
                  </button>
                  <button
                    className="px-3 py-1 rounded border border-red-300 text-red-600 hover:bg-red-50"
                    onClick={() => onDelete?.(p)}
                  >
                    Eliminar
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
