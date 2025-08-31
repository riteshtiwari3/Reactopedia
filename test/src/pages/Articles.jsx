import React, { useEffect, useState } from "react";
import "../Components/Articles.css";
import useArticleStore from "../store/useArticleStore";
import formatDateToRelative from "../utils/dateFormatter";
import { DateTime } from "luxon";

const articleImages = [
  "https://reactjs.org/logo-og.png",
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80",
  "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNvZGV8ZW58MHx8MHx8fDA%3D",
  "https://images.unsplash.com/photo-1550439062-609e1531270e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHByb2dyYW1taW5nfGVufDB8fDB8fHww",
  "https://images.unsplash.com/photo-1487017159836-4e23ece2e4cf?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTd8fHRlY2hub2xvZ3l8ZW58MHx8MHx8fDA%3D",
  "https://images.unsplash.com/photo-1503551723145-6c040742065b-v2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c3RyYXRlZ3l8ZW58MHx8MHx8fDA%3D",
  "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fHdvcmt8ZW58MHx8MHx8fDA%3D",
  "https://images.unsplash.com/photo-1518773553398-650c184e0bb3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29kZXxlbnwwfHwwfHx8MA%3D%3D",
  "https://images.unsplash.com/photo-1508317469940-e3de49ba902e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8aHRtbHxlbnwwfHwwfHx8MA%3D%3D",
];

const articles = [
  {
    title: "React 19 Released with New Compiler",
    link: "https://react.dev/blog/2024/12/05/react-19",
    content:
      "React 19 introduces a brand new compiler that optimizes rendering and reduces bundle size. This release focuses on improving performance and simplifying component behavior.",
    image: articleImages[0],
    views: "89,312",
    likes: 25421,
    comments: "124",
    shares: "1,018",
    time: "Today at 14:00",
    date: "2024-06-26",
  },
  {
    title: "Server Components Now Stable",
    link: "https://react.dev/reference/rsc/server-components",
    content:
      "React Server Components are now stable in React 19. They allow developers to offload rendering work to the server, improving client-side performance dramatically.",
    image: articleImages[1],
    views: "71,204",
    likes: 19842,
    comments: "86",
    shares: "943",
    time: "Yesterday at 10:20",
    date: "2024-06-25",
  },
  {
    title: "React DevTools Update Adds Flamegraph",
    link: "https://legacy.reactjs.org/blog/2018/09/10/introducing-the-react-profiler.html",
    content:
      "The latest version of React DevTools adds a powerful Flamegraph profiler to help developers track rendering performance and optimize components.",
    image: articleImages[2],
    views: "60,105",
    likes: 15332,
    comments: "59",
    shares: "712",
    time: "2 days ago",
    date: "2024-06-24",
  },
  {
    title: "React Docs Revamped for Better DX",
    link: "https://dev.to/lukeecart/the-react-documentation-has-been-revamped-4n0j",
    content:
      "React's documentation has been redesigned with a focus on learning and developer experience. The new site includes interactive examples and a comprehensive tutorial.",
    image: articleImages[3],
    views: "112,431",
    likes: 34001,
    comments: "172",
    shares: "1,521",
    time: "3 days ago",
    date: "2024-06-23",
  },
  {
    title: "React Native 0.74 Released",
    link: "https://medium.com/@onix_react/release-react-native-0-74-0-f343b96e8cbf",
    content:
      "React Native 0.74 brings improved Hermes engine support, faster reloads, and new debugging tools for mobile developers.",
    image: articleImages[4],
    views: "45,210",
    likes: 10234,
    comments: "61",
    shares: "512",
    time: "4 days ago",
    date: "2024-06-22",
  },
  {
    title: "Concurrent Rendering in React: A Deep Dive",
    link: "https://dev.to/krentrox/unlocking-performance-with-concurrent-rendering-in-react-18-1l64",
    content:
      "Explore how concurrent rendering works in React, its benefits, and how it improves user experience in large applications.",
    image: articleImages[5],
    views: "38,900",
    likes: 8931,
    comments: "47",
    shares: "401",
    time: "5 days ago",
    date: "2024-06-21",
  },
  {
    title: "React Suspense for Data Fetching",
    link: "https://dev.to/smitterhane/swap-out-useeffect-with-suspense-for-data-fetching-in-react-2leb",
    content:
      "Learn how to use React Suspense for smoother data fetching and loading states in your applications.",
    image: articleImages[6],
    views: "52,110",
    likes: 12021,
    comments: "74",
    shares: "620",
    time: "6 days ago",
    date: "2024-06-20",
  },
  {
    title: "10 Useful React Libraries for 2024",
    link: "https://dev.to/delia_code/top-10-react-libraries-and-tools-you-should-know-in-2024-1jok",
    content:
      "A curated list of 10 React libraries that can boost your productivity and enhance your projects in 2024.",
    image: articleImages[7],
    views: "77,320",
    likes: 15432,
    comments: "98",
    shares: "832",
    time: "1 week ago",
    date: "2024-06-19",
  },
  {
    title: "React and TypeScript: Best Practices",
    link: "https://www.sitepoint.com/react-with-typescript-best-practices/",
    content:
      "Master React and TypeScript together with these best practices, tips, and code examples.",
    image: articleImages[8],
    views: "34,800",
    likes: 7421,
    comments: "38",
    shares: "290",
    time: "1 week ago",
    date: "2024-06-18",
  },
  {
    title: "Optimizing React Apps for Performance",
    link: "https://www.geeksforgeeks.org/reactjs/optimizing-performance-in-reactjs/",
    content:
      "Discover techniques and tools to optimize your React applications for speed and efficiency.",
    image: articleImages[9],
    views: "59,200",
    likes: 13002,
    comments: "65",
    shares: "710",
    time: "2 weeks ago",
    date: "2024-06-17",
  },
  {
    title: "React State Management in 2024",
    link: "https://dev.to/nguyenhongphat0/react-state-management-in-2024-5e7l",
    content:
      "A look at the latest trends and solutions for managing state in React applications, including Redux, Zustand, and Jotai.",
    image: articleImages[10],
    views: "41,900",
    likes: 9001,
    comments: "53",
    shares: "410",
    time: "2 weeks ago",
    date: "2024-06-16",
  },
  {
    title: "React Hooks: Beyond useState and useEffect",
    link: "https://medium.com/@ozokweluvic/beyond-usestate-useeffect-reacts-hidden-hooks-for-performance-dx-6c2d872eca5e",
    content:
      "Explore advanced React hooks and how they can simplify complex logic in your components.",
    image: articleImages[11],
    views: "36,700",
    likes: 8123,
    comments: "44",
    shares: "350",
    time: "2 weeks ago",
    date: "2024-06-15",
  },
];

const ArticleCard = ({ article }) => {
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(article.likes || 0);

  const handleLike = (forceLike = false) => {
    if (!liked || forceLike) {
      setLikeCount((prev) => prev + 1);
      setLiked(true);
    } else if (liked && !forceLike) {
      setLikeCount((prev) => prev - 1);
      setLiked(false);
    }
  };

  let clickTimeout = null;
  const handleClick = () => {
    if (clickTimeout) {
      clearTimeout(clickTimeout);
      clickTimeout = null;
      if (!liked) handleLike(true);
    } else {
      clickTimeout = setTimeout(() => {
        clickTimeout = null;
      }, 250);
    }
  };

  return (
    <div
      className="reacto-article-card"
      onDoubleClick={() => {
        if (!liked) handleLike(true);
      }}
      onClick={handleClick}
    >
      <div className="reacto-article-header" style={{ marginBottom: "16px" }}>
        <img
          src={article.image}
          alt={article.title}
          className="reacto-article-avatar"
        />
        <div>
          <span className="reacto-article-title">{article.title}</span>
          {article.author && (
            <div className="reacto-article-author">~by {article.author.name}</div>
          )}
        </div>
      </div>

      <div className="reacto-article-image-wrap">
        {article.link || article.externalLink ? (
          <a
            href={article.link || article.externalLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={article.image}
              alt={article.title}
              className="reacto-article-image"
              style={{ width: "100%", height: "auto", cursor: "pointer" }}
            />
          </a>
        ) : (
          <img
            src={article.image}
            alt={article.title}
            className="reacto-article-image"
          />
        )}
      </div>

      <div className="reacto-article-actions">
        <button
          className={`reacto-like-btn${liked ? " liked" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            handleLike();
          }}
          aria-label="Like"
        >
          {liked ? "❤️" : "🤍"}
        </button>
        <span className="reacto-like-count">{likeCount} likes</span>
        <span className="reacto-article-time">
          {formatDateToRelative(article.date)}
          {/* {article.date ? formatDateToRelative(article.date) : article.time} */}
        </span>
      </div>

      <div className="reacto-article-content">
        <p>{article.content}</p>
        <div className="reacto-article-meta">
          <span>👁️ {article.views || 0} views</span>
          <span>💬 {article.comments || 0} comments</span>
          <span>🔁 {article.shares || 0} shares</span>
        </div>
      </div>
    </div>
  );
};

export default function ArticleSection() {
  // const getAllArticles = useArticleStore((state) => state.getAllArticles);
  // const userArticles = getAllArticles();
  // const allArticles = [...userArticles, ...articles];
  const [allArticles, setAllArticles] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/articles")
      .then((res) => res.json())
      .then((data) => {
        const fetchedArticles = data.map((article) => ({
          ...article,
          date : article.createdAt,
        }));
        setAllArticles([...articles,...fetchedArticles].sort((a, b) => DateTime.fromISO(b.date) - DateTime.fromISO(a.date)));
      })
      .catch((err) => console.error(err));
  }, []);
  console.log(allArticles)

  return (
    <div className="reacto-article-section">
      <h1 className="section-title">Latest in React</h1>
      <div className="reacto-article-row">
        {allArticles.map((article, idx) => (
          <ArticleCard key={idx} article={article} />
        ))}
      </div>
    </div>
  );
}

// import React from "react";
// import "../Components/Articles.css";

// const ArticleCard = ({ article }) => (
//   <div className="reacto-article-card">
//     <div className="reacto-article-header">
//       <img
//         src={article.image}
//         alt={article.title}
//         className="reacto-article-avatar"
//       />
//       <div>
//         <span className="reacto-article-title">{article.title}</span>
//         {article.author && (
//           <div className="reacto-article-author">~by {article.author}</div>
//         )}
//       </div>
//     </div>
//     <div className="reacto-article-image-wrap">
//       {article.externalLink ? (
//         <a
//           href={article.externalLink}
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           <img
//             src={article.image}
//             alt={article.title}
//             className="reacto-article-image"
//             style={{ width: "100%", height: "auto", cursor: "pointer" }}
//           />
//         </a>
//       ) : (
//         <img
//           src={article.image}
//           alt={article.title}
//           className="reacto-article-image"
//         />
//       )}
//     </div>
//     <div className="reacto-article-content">
//       <p>{article.content}</p>
//       <div className="reacto-article-meta">
//         <span>👁️ {article.views || 0} views</span>
//         <span>💬 {article.comments || 0} comments</span>
//         <span>🔁 {article.shares || 0} shares</span>
//       </div>
//     </div>
//   </div>
// );

// export default function ArticleSection({ articles }) {
//   return (
//     <div className="reacto-article-section">
//       <h1 className="section-title">Latest in React</h1>
//       <div className="reacto-article-row">
//         {articles.length === 0 ? (
//           <p>No articles yet.</p>
//         ) : (
//           articles.map((article, idx) => (
//             <ArticleCard key={article._id || idx} article={article} />
//           ))
//         )}
//       </div>
//     </div>
//   );
// }
