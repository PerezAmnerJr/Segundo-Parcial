const BASE = "https://jsonplaceholder.typicode.com";

export async function fetchPosts({ signal }) {
  const res = await fetch(`${BASE}/posts`, { signal });
  if (!res.ok) throw new Error("No se pudieron obtener los posts");
  return res.json();
}

export async function createPostApi(data) {
  // userId fijo 1 (requisito)
  const payload = { userId: 1, title: data.title.trim(), body: data.body.trim() };
  const res = await fetch(`${BASE}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw new Error("No se pudo crear el post");
  return res.json(); // JSONPlaceholder simula id, etc.
}

export async function updatePostApi(id, patch) {
  const res = await fetch(`${BASE}/posts/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patch),
  });
  if (!res.ok) throw new Error("No se pudo actualizar el post");
  return res.json();
}

export async function deletePostApi(id) {
  const res = await fetch(`${BASE}/posts/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("No se pudo eliminar el post");
  return true;
}
