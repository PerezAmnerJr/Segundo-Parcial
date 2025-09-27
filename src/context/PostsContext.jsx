import { createContext, useContext, useEffect, useMemo, useReducer } from "react";
import { fetchPosts, createPostApi, updatePostApi, deletePostApi } from "../api/posts";

const PostsContext = createContext(null);

const initialState = {
  items: [],
  loading: false,
  error: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "LOAD_START":
      return { ...state, loading: true, error: null };
    case "LOAD_SUCCESS":
      return { ...state, loading: false, items: action.payload };
    case "LOAD_ERROR":
      return { ...state, loading: false, error: action.payload };
    case "ADD_OPTIMISTIC":
      return { ...state, items: [action.payload, ...state.items] };
    case "UPDATE_OPTIMISTIC":
      return {
        ...state,
        items: state.items.map((p) => (p.id === action.payload.id ? { ...p, ...action.payload } : p)),
      };
    case "DELETE_OPTIMISTIC":
      return { ...state, items: state.items.filter((p) => p.id !== action.payload) };
    default:
      return state;
  }
}

export function PostsProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // cargar posts
  useEffect(() => {
    const ac = new AbortController();
    (async () => {
      try {
        dispatch({ type: "LOAD_START" });
        const data = await fetchPosts({ signal: ac.signal });
        dispatch({ type: "LOAD_SUCCESS", payload: data });
      } catch (e) {
        if (e.name !== "AbortError") dispatch({ type: "LOAD_ERROR", payload: e.message });
      }
    })();
    return () => ac.abort();
  }, []);

  // acciones CRUD (optimistic UI)
  const actions = useMemo(() => ({
    async createPost(data) {
      const temp = { id: crypto.randomUUID(), userId: 1, ...data };
      dispatch({ type: "ADD_OPTIMISTIC", payload: temp });
      try {
        const created = await createPostApi(data);
        // opcional: reconciliar id simulado con devuelto
        dispatch({ type: "UPDATE_OPTIMISTIC", payload: created });
      } catch (e) {
        // revert simple: quitar temp
        dispatch({ type: "DELETE_OPTIMISTIC", payload: temp.id });
        throw e;
      }
    },
    async updatePost(id, patch) {
      const merged = { id, ...patch };
      const prev = state.items.find((p) => p.id === id);
      dispatch({ type: "UPDATE_OPTIMISTIC", payload: merged });
      try {
        await updatePostApi(id, patch);
      } catch (e) {
        // revert
        dispatch({ type: "UPDATE_OPTIMISTIC", payload: prev });
        throw e;
      }
    },
    async deletePost(id) {
      const prev = state.items;
      dispatch({ type: "DELETE_OPTIMISTIC", payload: id });
      try {
        await deletePostApi(id);
      } catch (e) {
        // revert
        dispatch({ type: "LOAD_SUCCESS", payload: prev });
        throw e;
      }
    },
  }), [state.items]);

  const value = { ...state, ...actions };
  return <PostsContext.Provider value={value}>{children}</PostsContext.Provider>;
}

export function usePostsContext() {
  const ctx = useContext(PostsContext);
  if (!ctx) throw new Error("usePostsContext debe usarse dentro de <PostsProvider>");
  return ctx;
}
