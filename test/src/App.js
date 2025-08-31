// // import { useEffect, useState } from 'react';
// // const cors = require('cors');
// // app.use(cors());

// // function App() {
// //   const [msg, setMsg] = useState('');
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState('');

// //   useEffect(() => {
// //     fetch('http://localhost:5000/api/message')
// //       .then(res => {
// //         if (!res.ok) {
// //           throw new Error(`HTTP error! Status: ${res.status}`);
// //         }
// //         return res.json();
// //       })
// //       .then(data => setMsg(data.message))
// //       .catch(err => setError(err.message))
// //       .finally(() => setLoading(false));
// //   }, []);

// //   if (loading) return <div>Loading...</div>;
// //   if (error) return <div>Error: {error}</div>;
// //     return <div>{msg}</div>;
// //   }

// import React, { useState, useEffect } from "react";
// import PostArticles from "./pages/Posts";
// import ArticleSection from "./pages/ArticleSection"; // create this if you want a separate section

// function App() {
//   const [articles, setArticles] = useState([]);

//   // Fetch articles from backend
//   const fetchArticles = () => {
//     fetch("http://localhost:5000/api/articles")
//       .then(res => res.json())
//       .then(data => setArticles(data));
//   };

//   useEffect(() => {
//     fetchArticles();
//   }, []);

//   return (
//     <div>
//       <PostArticles articles={articles} fetchArticles={fetchArticles} />
//       <ArticleSection articles={articles} />
//     </div>
//   );
// }

// export default App;




import React, { useState, useEffect } from "react";
import PostArticles from "./pages/Posts";
import ArticleSection from "./pages/Articles";

function App() {
  const [articles, setArticles] = useState([]);

  // Fetch articles from backend
  const fetchArticles = () => {
    fetch("http://localhost:5000/api/articles")
      .then(res => res.json())
      .then(data => setArticles(data));
  };

  useEffect(() => {
    fetchArticles();
  }, []);

  return (
    <div>
      <PostArticles articles={articles} fetchArticles={fetchArticles} />
      <ArticleSection articles={articles} />
    </div>
  );
}

export default App;