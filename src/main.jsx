import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import { PostsProvider } from "./context/PostsContext.jsx";
import Home from "./pages/Home.jsx";
import NewPost from "./pages/NewPost.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <PostsProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/nuevo" element={<NewPost />} />
        </Routes>
      </PostsProvider>
    </BrowserRouter>
  </React.StrictMode>
);
