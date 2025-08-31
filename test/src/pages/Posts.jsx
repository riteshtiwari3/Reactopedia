


import React, { useState, useEffect } from "react";
import "../Components/Posts.css";
import { FaPlus, FaTrash } from "react-icons/fa";
import formatDateToRelative from "../utils/dateFormatter";
import { auth } from "../firebase";

export default function PostArticles() {
  const [articles, setArticles] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageLink, setImageLink] = useState("");
  const [externalLink, setExternalLink] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  // Fetch articles from API
  useEffect(() => {
    fetch("http://localhost:5000/api/articles")
      .then(res => res.json())
      .then(data => setArticles(data));
  }, []);

  // Add article via API
  const handleSubmit = async (e) => {
    e.preventDefault();
    const newArticle = {
      title,
      content,
      image: imageLink || "https://reactjs.org/logo-og.png",
      externalLink: externalLink || null,
      date: new Date().toISOString(),
      likes: 0,
      views: 0,
      comments: 0,
      shares: 0,
      author:{
        name: auth.currentUser.displayName || "Anonymous",
        image: auth.currentUser.photoURL || "https://reactjs.org/logo-og.png"
      }
    };
    const res = await fetch("http://localhost:5000/api/articles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newArticle),
    });
    const saved = await res.json();
    setArticles([saved, ...articles]);
    setTitle("");
    setContent("");
    setImageLink("");
    setExternalLink("");
    setShowForm(false);
  };

  // Delete article via API
  const handleDeleteClick = (id) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    await fetch(`http://localhost:5000/api/articles/${deleteId}`, {
      method: "DELETE",
    });
    setArticles(articles.filter(a => a._id !== deleteId));
    setShowConfirm(false);
    setDeleteId(null);
  };

  const cancelDelete = () => {
    setShowConfirm(false);
    setDeleteId(null);
  };

  return (
    <div className="post-article-wrapper">
      <div className="post-article-form-container">
        <div className="post-article-header">
          <h2>Articles</h2>
          <button
            className="create-post-btn"
            onClick={() => setShowForm(!showForm)}
            title="Create New Post"
          >
            <FaPlus />
            &nbsp;New Post
          </button>
        </div>

        {showForm && (
          <form className="post-article-form" onSubmit={handleSubmit}>
            <label>Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="Your article title"
            />
            <label>Content</label>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              placeholder="Write something awesome..."
            />
            <label>Image URL (optional)</label>
            <input
              type="url"
              value={imageLink}
              onChange={(e) => setImageLink(e.target.value)}
              placeholder="https://example.com/image.png"
            />
            <label>External Link (optional)</label>
            <input
              type="url"
              value={externalLink}
              onChange={(e) => setExternalLink(e.target.value)}
              placeholder="https://example.com"
            />
            <button type="submit" className="submit-btn">
              Post Article
            </button>
          </form>
        )}

        <hr className="divider" />

        <div className="article-list">
          {articles.length === 0 ? (
            <p className="no-articles-msg">No articles yet.</p>
          ) : (
            articles.map((article) => (
              <div className="reacto-article-card" key={article._id}>
                <button
                  className="delete-btn"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleDeleteClick(article._id);
                  }}
                  title="Delete Article"
                >
                  <FaTrash />
                  <span className="delete-text">Delete</span>
                </button>

                <div className="reacto-article-header">
                  <img
                    src={article.image || "https://reactjs.org/logo-og.png"}
                    alt="article"
                    className="reacto-article-avatar"
                  />
                  <span className="reacto-article-title">{article.title}</span>
                </div>

                {article.externalLink ? (
                  <a
                    href={article.externalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <img
                      src={article.image || "https://reactjs.org/logo-og.png"}
                      alt="article"
                      className="reacto-article-image"
                    />
                  </a>
                ) : (
                  <img
                    src={article.image || "https://reactjs.org/logo-og.png"}
                    alt="article"
                    className="reacto-article-image"
                  />
                )}

                <p className="reacto-article-content">{article.content}</p>
                <small>{formatDateToRelative(article.date)}</small>
              </div>
            ))
          )}
        </div>
      </div>

      {showConfirm && (
        <div className="modal-overlay">
          <div className="modal-container">
            <h3>⚠️ Are you sure you want to delete this article?</h3>
            <div className="modal-actions">
              <button onClick={cancelDelete} className="modal-cancel">
                Cancel
              </button>
              <button onClick={confirmDelete} className="modal-confirm">
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    );
  }







// import React, { useState } from "react";

// export default function PostArticles({ articles, fetchArticles }) {
//   const [showForm, setShowForm] = useState(false);
//   const [title, setTitle] = useState("");
//   const [content, setContent] = useState("");
//   const [imageLink, setImageLink] = useState("");
//   const [externalLink, setExternalLink] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const newArticle = {
//       title,
//       content,
//       image: imageLink || "https://reactjs.org/logo-og.png",
//       externalLink: externalLink || null,
//       date: new Date().toISOString(),
//       likes: 0,
//       views: 0,
//       comments: 0,
//       shares: 0,
//     };
//     await fetch("http://localhost:5000/api/articles", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(newArticle),
//     });
//     fetchArticles(); // Refresh articles after POST
//     setTitle("");
//     setContent("");
//     setImageLink("");
//     setExternalLink("");
//     setShowForm(false);
//   };

//   return (
//     <div>
//       <button onClick={() => setShowForm(!showForm)}>
//         {showForm ? "Cancel" : "New Post"}
//       </button>
//       {showForm && (
//         <form onSubmit={handleSubmit}>
//           <input
//             type="text"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             required
//             placeholder="Title"
//           />
//           <textarea
//             value={content}
//             onChange={(e) => setContent(e.target.value)}
//             required
//             placeholder="Content"
//           />
//           <input
//             type="url"
//             value={imageLink}
//             onChange={(e) => setImageLink(e.target.value)}
//             placeholder="Image URL"
//           />
//           <input
//             type="url"
//             value={externalLink}
//             onChange={(e) => setExternalLink(e.target.value)}
//             placeholder="External Link"
//           />
//           <button type="submit">Post Article</button>
//         </form>
//       )}
//     </div>
//   );
// }
