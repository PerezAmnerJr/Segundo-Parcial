import { useMemo, useState } from "react";
import { usePostsContext } from "../context/PostsContext";

export default function usePosts() {
  const ctx = usePostsContext();
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ctx.items;
    return ctx.items.filter((p) => p.title.toLowerCase().includes(q));
  }, [ctx.items, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const paginated = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, currentPage]);

  function next() { setPage((p) => Math.min(p + 1, totalPages)); }
  function prev() { setPage((p) => Math.max(p - 1, 1)); }
  function goTo(n) { setPage(() => Math.min(Math.max(1, n), totalPages)); }

  return {
    ...ctx, // items, loading, error, CRUD
    query, setQuery,
    page: currentPage, totalPages, pageSize,
    paginated,
    next, prev, goTo,
  };
}
