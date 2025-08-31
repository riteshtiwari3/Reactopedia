import { useState, useEffect } from "react";
import Layout from "../Components/Layout";
import "../Components/Docs.css";
import { IoSearch } from "react-icons/io5";
import { GiHamburgerMenu } from "react-icons/gi";

// Menu items
const menuItems = [
  "Quick Start",
  "Tutorial: Tic-Tac-Toe",
  "Thinking in React",
  "Installation",
  "Setup",
  "Describing the UI",
  "Adding Interactivity",
  "Managing State",
];

const pageContent = {
  "Quick Start": {
    title: "Quick Start",
    content: `
Welcome to the React documentation! This section will walk you through the foundational knowledge needed to begin building apps with React.

## You will learn

- How to create and nest components
- How to write JSX to describe UI
- How to display dynamic data
- How to apply styles to components
- How to conditionally render elements
- How to render lists using .map()
- How to handle events (e.g., clicks)
- How to manage local component state
- How to pass props between components
- How to split code into reusable files
- How to structure your React app folder
- How to deploy your first app

## What is React?

React is a JavaScript library for building user interfaces. It's component-based and allows you to build encapsulated pieces of UI that manage their own state.

## Why use React?

- Efficient and fast rendering with Virtual DOM
- Component-based architecture
- Reusable and testable components
- Easy integration with other libraries
- Large community and rich ecosystem

## Setting Up

To get started, use Create React App:

\`\`\`bash
npx create-react-app my-first-app
cd my-first-app
npm start
\`\`\`

This command scaffolds a new React project and starts the development server.

## Basic Project Structure

- \`public/index.html\`: Single HTML page
- \`src/index.js\`: Entry point for React
- \`src/App.js\`: Main component file
- \`src/components/\`: Your custom reusable components

## Sample Component

\`\`\`jsx
function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}
\`\`\`

## Rendering the Component

\`\`\`jsx
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Welcome name="Divyansh" />);
\`\`\`

## JSX Tips

- JSX allows HTML-like syntax in JavaScript
- Use \`className\` instead of \`class\`
- Wrap elements in a parent tag or React.Fragment (\`<></>\`)
- Embed JavaScript using curly braces: \`{expression}\`

## Styling Your Components

You can add CSS in many ways:

- Global styles (via \`App.css\`)
- CSS Modules
- Styled Components
- Inline styles:

\`\`\`jsx
const style = { color: "blue", fontSize: "18px" };
<h1 style={style}>Styled Heading</h1>
\`\`\`

## Adding Interactivity

\`\`\`jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Click Me</button>
    </>
  );
}
\`\`\`

## Creating Multiple Components

\`\`\`jsx
// File: src/components/Greeting.js
function Greeting({ user }) {
  return <p>Welcome, {user}!</p>;
}
export default Greeting;
\`\`\`

Use in App:

\`\`\`jsx
import Greeting from "./components/Greeting";
function App() {
  return <Greeting user="Divyansh" />;
}
\`\`\`

## Folder Best Practices

- \`/components\`: Reusable components
- \`/pages\`: Pages or views
- \`/hooks\`: Custom hooks
- \`/assets\`: Images, fonts, etc.
- \`/styles\`: Global or modular styles

## Deployment Options

- GitHub Pages
- Netlify
- Vercel
- Firebase Hosting

Netlify Example:

\`\`\`bash
npm install netlify-cli -g
netlify deploy
\`\`\`

## Next Steps

- Learn about React Router
- Understand useEffect and side-effects
- Explore component lifecycles
- Try fetching API data
- Use Context for global state
- Optimize performance with memoization
    `,
  },

  "Tutorial: Tic-Tac-Toe": {
     title: "Tutorial: Tic-Tac-Toe",
  content: `
This tutorial introduces you to React fundamentals by building a classic game: Tic-Tac-Toe.

## What you'll build

- A fully interactive 3x3 grid game
- The ability to go back in time to previous moves
- A winner detection system
- UI updates with React state
- React component tree navigation

## Setup Instructions

\`\`\`bash
npx create-react-app tic-tac-toe
cd tic-tac-toe
npm start
\`\`\`

## Step 1: Square Component

\`\`\`jsx
function Square({ value, onClick }) {
  return (
    <button className="square" onClick={onClick}>
      {value}
    </button>
  );
}
\`\`\`

## Step 2: Board Component

\`\`\`jsx
function Board({ squares, onClick }) {
  function renderSquare(i) {
    return <Square value={squares[i]} onClick={() => onClick(i)} />;
  }

  return (
    <div>
      <div className="board-row">
        {renderSquare(0)}{renderSquare(1)}{renderSquare(2)}
      </div>
      <div className="board-row">
        {renderSquare(3)}{renderSquare(4)}{renderSquare(5)}
      </div>
      <div className="board-row">
        {renderSquare(6)}{renderSquare(7)}{renderSquare(8)}
      </div>
    </div>
  );
}
\`\`\`

## Step 3: Game Logic

\`\`\`jsx
function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const xIsNext = currentMove % 2 === 0;
  const currentSquares = history[currentMove];

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(move) {
    setCurrentMove(move);
  }

  return (
    <div className="game">
      <div className="game-board">
        <Board
          squares={currentSquares}
          onClick={(i) => {
            if (calculateWinner(currentSquares) || currentSquares[i]) return;
            const nextSquares = currentSquares.slice();
            nextSquares[i] = xIsNext ? "X" : "O";
            handlePlay(nextSquares);
          }}
        />
      </div>
      <div className="game-info">
        <ol>
          {history.map((_, move) => (
            <li key={move}>
              <button onClick={() => jumpTo(move)}>
                {move === 0 ? "Go to game start" : \`Go to move #\${move}\`}
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
\`\`\`

## Step 4: Winner Logic

\`\`\`jsx
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}
\`\`\`

## Final Notes

This project taught you:

- Component creation and composition
- State management with \`useState\`
- Conditional rendering
- "Lifting state up"
- Time travel with history
- Pure functions (like \`calculateWinner()\`)

Try expanding it into a 4x4 game, or add player names and score counters!
  `,
  },

  "Thinking in React": {
    title: "Thinking in React",
  content: `
React can change how you think about the designs you look at and the apps you build. It emphasizes building **modular, declarative UI** using components.

## Core Principles

- Break down the UI into a component hierarchy
- Build a static version of the UI
- Identify the minimal state needed
- Decide where state should live
- Add inverse data flow
- Make components reusable and predictable

## Step-by-Step Process

Let's walk through an example of building a **Searchable Product Table**.

### Step 1: Mock the Data

\`\`\`js
const PRODUCTS = [
  { category: "Fruits", price: "$1", stocked: true, name: "Apple" },
  { category: "Fruits", price: "$1", stocked: true, name: "Dragonfruit" },
  { category: "Fruits", price: "$2", stocked: false, name: "Passionfruit" },
  { category: "Vegetables", price: "$2", stocked: true, name: "Spinach" },
  { category: "Vegetables", price: "$4", stocked: false, name: "Pumpkin" },
  { category: "Vegetables", price: "$1", stocked: true, name: "Peas" }
];
\`\`\`

### Step 2: Design the UI Hierarchy

Break the UI into components:

- \`FilterableProductTable\`
  - \`SearchBar\`
  - \`ProductTable\`
    - \`ProductCategoryRow\`
    - \`ProductRow\`

### Step 3: Build a Static Version

Start with dummy data and props. Don’t use state yet.

### Step 4: Identify Minimal State

Ask yourself:

- What is the minimal data that represents the UI?
- Is it passed as props, can it be computed, or must it be tracked with state?

In our example, state includes:
- Search query
- Filter in-stock only

### Step 5: Decide Where State Should Live

- Search input state: \`FilterableProductTable\`
- Passed to \`SearchBar\` and \`ProductTable\`

Use \`useState\` and pass handler functions down.

### Step 6: Add Interactivity

\`\`\`jsx
function FilterableProductTable({ products }) {
  const [filterText, setFilterText] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);

  return (
    <>
      <SearchBar
        filterText={filterText}
        inStockOnly={inStockOnly}
        onFilterTextChange={setFilterText}
        onInStockChange={setInStockOnly}
      />
      <ProductTable products={products} filterText={filterText} inStockOnly={inStockOnly} />
    </>
  );
}
\`\`\`

## Component Tips

- Keep components **pure** (same input = same output)
- Avoid unnecessary re-renders
- Use keys when rendering lists
- Separate concerns: one component per responsibility

## Final Thoughts

Thinking in React encourages:

- Building from **components first**
- Making **data flow explicit**
- Designing **clean and reusable UIs**
- Embracing **unidirectional data flow**

Once you master this thought process, designing large-scale UIs becomes faster, more predictable, and easier to maintain.

Try building your own UI using this flow — start small, and evolve it!

  `,
  },

  Installation: {
    title: "Installation",
  content: `
React can be installed in several ways depending on your use case. Whether you're starting a new app or integrating into an existing one, React provides flexible options.

## Prerequisites

Before installing React, ensure the following are installed:

- **Node.js** (version 14 or later)
- **npm** (Node Package Manager)

Check versions:

\`\`\`bash
node -v
npm -v
\`\`\`

Install from [https://nodejs.org](https://nodejs.org) if needed.

---

## Option 1: Using Create React App (CRA)

**CRA** is the official React setup tool and is great for beginners.

\`\`\`bash
npx create-react-app my-app
cd my-app
npm start
\`\`\`

This sets up:

- Babel + Webpack
- React + ReactDOM
- ESLint + Web Vitals
- Folder structure and scripts

### Folder Structure

\`\`\`
my-app/
├── public/
│   └── index.html
├── src/
│   ├── App.js
│   ├── index.js
│   └── components/
└── package.json
\`\`\`

---

## Option 2: Using Vite (Modern and Fast)

Vite is a blazing-fast alternative to CRA using native ESM and hot reload.

\`\`\`bash
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
\`\`\`

Why Vite?

- Faster dev server
- Instant HMR (Hot Module Reloading)
- Modern tooling (ESBuild)

---

## Option 3: Using Parcel (Zero-config bundler)

Parcel is a fast, zero-config bundler that works well with React.

\`\`\`bash
npm install -g parcel-bundler
npm init -y
npm install react react-dom
touch index.html index.jsx
parcel index.html
\`\`\`

### index.html

\`\`\`html
<div id="root"></div>
<script src="./index.jsx"></script>
\`\`\`

### index.jsx

\`\`\`jsx
import React from "react";
import ReactDOM from "react-dom";

ReactDOM.render(<h1>Hello, React!</h1>, document.getElementById("root"));
\`\`\`

---

## Option 4: Using React via CDN (No build tools)

For learning or embedding in a static site:

\`\`\`html
<!DOCTYPE html>
<html>
  <head>
    <meta charset="UTF-8" />
    <title>React CDN</title>
    <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  </head>
  <body>
    <div id="root"></div>
    <script>
      const element = React.createElement("h1", null, "Hello from React!");
      ReactDOM.render(element, document.getElementById("root"));
    </script>
  </body>
</html>
\`\`\`

---

## Installing Additional Tools

### React Router

\`\`\`bash
npm install react-router-dom
\`\`\`

### State Management (e.g., Zustand or Redux)

\`\`\`bash
npm install zustand
npm install @reduxjs/toolkit react-redux
\`\`\`

### UI Libraries

\`\`\`bash
npm install react-bootstrap bootstrap
npm install react-icons
\`\`\`

---

## Environment Tips

- Use **.env** files to define environment variables
- Use **npm scripts** like \`npm run build\` and \`npm test\`
- Explore **ESLint** and **Prettier** for code formatting

---

## Final Recommendations

- Use **CRA** if you're a beginner or need a quick start
- Use **Vite** for most modern projects
- Use **Parcel** if you want simplicity
- Use **CDN** for prototyping or learning without setup

Once installed, move to the **Setup** section to organize your files and structure your app properly.
  `,
  },

  Setup: {
    title: "Setup",
  content: `
Setting up your React project properly helps ensure scalability, readability, and maintainability.

## Initial Cleanup

If you used \`create-react-app\` or Vite, remove unused boilerplate files:

- Delete: \`logo.svg\`, \`App.test.js\`, \`setupTests.js\`, etc.
- Clean \`App.js\` and \`index.js\` to a minimal starting point.

## Recommended Folder Structure

\`\`\`
src/
├── assets/         # Static assets like images, fonts
├── components/     # Reusable UI components
├── pages/          # Page-level components
├── hooks/          # Custom React hooks
├── context/        # Context providers and consumers
├── services/       # API logic
├── styles/         # Global and modular styles
├── utils/          # Utility functions
├── App.js          # Main component
├── index.js        # Entry point
└── routes.js       # Route definitions (optional)
\`\`\`

## Configuring React Router

Install React Router:

\`\`\`bash
npm install react-router-dom
\`\`\`

### Example Setup in \`App.js\`:

\`\`\`jsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}
\`\`\`

## Styling Options

React allows multiple styling approaches:

- Global CSS (e.g., \`App.css\`)
- CSS Modules: \`Component.module.css\`
- Styled Components
- Tailwind CSS or Bootstrap
- Inline styles for quick tests

### Example using CSS Modules:

\`\`\`jsx
import styles from "./Button.module.css";
function Button() {
  return <button className={styles.primary}>Click Me</button>;
}
\`\`\`

## Setup Checklist

✅ Node & npm installed  
✅ React app scaffolded (CRA or Vite)  
✅ Boilerplate cleaned  
✅ Folder structure created  
✅ React Router configured  
✅ Global styles and resets added  
✅ Static assets folder ready  
✅ Optional: ESLint, Prettier, Husky configured  

## Optional Tools to Add

- **ESLint & Prettier** for linting and formatting
- **dotenv** for environment variables
- **axios** for API requests
- **Zustand or Redux Toolkit** for global state
- **React Query** or **TanStack Query** for data fetching

\`\`\`bash
npm install eslint prettier axios dotenv zustand
\`\`\`

## Planning API & Backend

If your React app interacts with a backend:

- Create a \`services/\` folder
- Define API calls using \`axios\` or \`fetch\`
- Use async/await with error handling

\`\`\`js
// services/api.js
import axios from "axios";
export const getUsers = () => axios.get("/api/users");
\`\`\`

---

A solid setup saves time in the long run. Once you're done here, you can move on to writing actual UI in **Describing the UI**.
  `,
  },
  "Describing the UI": {
  title: "Describing the UI",
  content: `
Describing the UI is the first step in building a React component. In React, we use a syntax extension called **JSX** to describe what the UI should look like.

---

## What is JSX?

JSX stands for **JavaScript XML**. It allows you to write HTML-like code inside JavaScript.

### Example:

\`\`\`jsx
const name = "Divyansh";
const element = <h1>Hello, {name}!</h1>;
\`\`\`

JSX allows embedding dynamic values using curly braces \`{ }\`.

---

## JSX Rules

- **Wrap** elements in a single parent (or use \`<></>\`)
- Use \`className\` instead of \`class\`
- Use \`htmlFor\` instead of \`for\`
- Close all tags (even \`<input />\`, \`<img />\`)

---

## Rendering Elements

Elements in React are **immutable**. Once rendered, React updates only what's necessary.

\`\`\`jsx
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<h1>Hello, React!</h1>);
\`\`\`

React uses a **Virtual DOM** to compare updates efficiently and re-render only what changed.

---

## Embedding Expressions

You can embed JavaScript expressions within JSX:

\`\`\`jsx
const user = {
  firstName: "Divyansh",
  lastName: "Sabharwal"
};

const element = <p>Hello, {user.firstName + " " + user.lastName}</p>;
\`\`\`

---

## JSX with Conditionals

JSX does not support if-else directly, but you can use:

### Ternary:

\`\`\`jsx
{isLoggedIn ? <p>Welcome back!</p> : <p>Please log in.</p>}
\`\`\`

### && Operator:

\`\`\`jsx
{notifications.length > 0 && <p>You have new messages</p>}
\`\`\`

---

## Creating Components

Components are reusable blocks of UI.

### Function Component:

\`\`\`jsx
function Welcome(props) {
  return <h1>Hello, {props.name}!</h1>;
}
\`\`\`

### Using the Component:

\`\`\`jsx
<Welcome name="Divyansh" />
\`\`\`

---

## Nesting Components

Components can be nested and composed:

\`\`\`jsx
function App() {
  return (
    <div>
      <Header />
      <Main />
      <Footer />
    </div>
  );
}
\`\`\`

This structure makes large UIs easy to manage.

---

## Fragments

To avoid unnecessary \`<div>\` wrappers, use:

\`\`\`jsx
<>
  <h1>Title</h1>
  <p>Subtitle</p>
</>
\`\`\`

This keeps your DOM clean.

---

## Lists and Keys

Use \`.map()\` to render lists:

\`\`\`jsx
const items = ["React", "Vue", "Angular"];
const list = items.map((tech, index) => <li key={index}>{tech}</li>);
\`\`\`

> Always assign a unique \`key\` prop to improve rendering efficiency.

---

## Best Practices

- Use **small reusable** components
- Avoid inline styles for large apps
- Keep UI logic separate from backend logic
- Use **meaningful HTML elements** for accessibility

---

This chapter helps you understand how JSX is the bridge between design and logic. Next up, you’ll add behavior with **Adding Interactivity**!
  `,
},


  "Adding Interactivity": {
     title: "Adding Interactivity",
  content: `
In React, interactivity is added using **event handlers** and **state**.

---

## Handling Events in React

React handles events using camelCase and function references.

### Example: Click Event

\`\`\`jsx
function Button() {
  const handleClick = () => {
    alert("Button clicked!");
  };

  return <button onClick={handleClick}>Click Me</button>;
}
\`\`\`

Common event types:

- \`onClick\`
- \`onChange\`
- \`onSubmit\`
- \`onMouseOver\`
- \`onKeyDown\`

---

## Using useState

The \`useState()\` Hook lets you add state to a functional component.

### Example: Counter

\`\`\`jsx
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>Click</button>
    </div>
  );
}
\`\`\`

> React re-renders your component when state changes.

---

## Forms and Input Fields

React uses **controlled components** for form elements.

### Example: Text Input

\`\`\`jsx
function NameForm() {
  const [name, setName] = useState("");

  const handleChange = (e) => {
    setName(e.target.value);
  };

  return (
    <input type="text" value={name} onChange={handleChange} />
  );
}
\`\`\`

---

## Controlled vs Uncontrolled Inputs

| Controlled | Uncontrolled |
|------------|--------------|
| Uses \`useState\` | Uses \`ref\` |
| React controls input value | DOM controls input |
| Preferred in React | Useful for simple tasks |

---

## Toggling Visibility Example

\`\`\`jsx
function ToggleMessage() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <button onClick={() => setShow(!show)}>
        {show ? "Hide" : "Show"} Message
      </button>
      {show && <p>This is a toggled message.</p>}
    </div>
  );
}
\`\`\`

---

## Common Mistakes to Avoid

❌ Updating state directly  
✅ Use the setter function:

\`\`\`js
// Wrong
count++;

// Correct
setCount(count + 1);
\`\`\`

❌ Forgetting that state updates are async  
✅ Use updater functions if needed:

\`\`\`jsx
setCount(prev => prev + 1);
\`\`\`

---

## Summary

- Use event handlers to make components interactive
- Manage local state with \`useState\`
- Bind form inputs with controlled components
- Update UI by triggering state changes
- Practice with small components like toggles, counters, forms

In the next section, you’ll learn how to **manage state across multiple components** effectively!
  `,
  },

  "Managing State": {
   title: "Managing State",
  content: `
State refers to the data your app tracks and responds to—such as input values, toggles, and fetched data. React uses **hooks** and **props** to manage this state effectively.

---

## 1. Local Component State

Use the \`useState\` hook to store state inside a single component.

### Example:

\`\`\`jsx
const [count, setCount] = useState(0);
\`\`\`

✅ Best for:
- Input fields
- UI toggles
- Modals
- Local counters

---

## 2. Shared State (Between Components)

When two or more components need to share the same state, **lift the state up** to their common parent.

### Example:

\`\`\`jsx
function Parent() {
  const [name, setName] = useState("");

  return (
    <>
      <Input name={name} setName={setName} />
      <Display name={name} />
    </>
  );
}
\`\`\`

> Pass state and updater as props.

---

## 3. Global State

Use global state when you need access across unrelated components.

### Options:

#### ✅ React Context (built-in):

\`\`\`jsx
const UserContext = createContext();

function App() {
  const [user, setUser] = useState("Divyansh");

  return (
    <UserContext.Provider value={{ user, setUser }}>
      <Navbar />
      <Profile />
    </UserContext.Provider>
  );
}
\`\`\`

#### ✅ Zustand (lightweight global store):

\`\`\`bash
npm install zustand
\`\`\`

\`\`\`js
import create from "zustand";

const useStore = create((set) => ({
  user: "Divyansh",
  setUser: (name) => set({ user: name }),
}));
\`\`\`

Access anywhere:

\`\`\`js
const user = useStore((state) => state.user);
\`\`\`

#### ✅ Redux Toolkit (for complex apps):

\`\`\`bash
npm install @reduxjs/toolkit react-redux
\`\`\`

---

## 4. useReducer for Complex Local State

When you have **multiple related values**, useReducer is a better fit.

### Example:

\`\`\`jsx
const reducer = (state, action) => {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    default:
      return state;
  }
};

const [state, dispatch] = useReducer(reducer, { count: 0 });
\`\`\`

---

## 5. State Design Principles

- ✅ Minimal: Only store what's necessary
- ✅ Derivable: Avoid duplicating props as state
- ✅ Consistent: Use one source of truth
- ❌ Don’t mutate state directly (always use updater functions)

---

## Summary Table

| Type           | Hook / Tool           | Use Case                          |
|----------------|------------------------|-----------------------------------|
| Local          | \`useState\`           | Single component data             |
| Shared         | \`props\`, \`lift state\` | Between sibling/child components |
| Global         | Context / Zustand / Redux | App-wide state, user auth, theme |
| Complex Local  | \`useReducer\`          | Forms, counters, toggle groups   |

---

## Best Practices

- Split logic into custom hooks (\`/hooks/useUser.js\`)
- Avoid deep prop drilling
- Prefer Context or Zustand over Redux for simpler global state
- Keep state close to where it’s used

---

Now that you understand state management, you're ready to structure your app and begin working with real-world data and side effects!
  `,
  },
};

function Docs() {
  const [activePage, setActivePage] = useState("Quick Start");
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const toggleSidebar = () => {
    setSidebarVisible(!sidebarVisible);
  };

  useEffect(() => {
    document.body.style.overflow = sidebarVisible ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [sidebarVisible]);

  // 🔍 Filter based on title or content
  const filteredMenu = menuItems.filter((item) => {
    const lowerSearch = searchTerm.toLowerCase();
    const titleMatch = item.toLowerCase().includes(lowerSearch);
    const contentMatch = pageContent[item]?.content
      ?.toLowerCase()
      .includes(lowerSearch);
    return titleMatch || contentMatch;
  });

  return (
    <Layout>
      {/* Mobile Header */}
      <div className="docs-mobile-header">
        <button className="toggle-sidebar-btn" onClick={toggleSidebar}>
          <GiHamburgerMenu size={22} />
        </button>
        <span className="docs-header-title">{activePage}</span>
      </div>

      {/* Overlay */}
      {sidebarVisible && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarVisible(false)}
        ></div>
      )}

      <div className="container">
        {/* Sidebar */}
        <aside
          className={`left sidebar ${sidebarVisible ? "mobile-visible" : ""}`}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="search-box">
            <IoSearch />
            <input
              type="text"
              placeholder="Search..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <ul className="list">
            {filteredMenu.map((item) => (
              <li
                key={item}
                className={`list-item ${activePage === item ? "active" : ""}`}
                onClick={() => {
                  setActivePage(item);
                  setSidebarVisible(false);
                  setSearchTerm("");
                }}
              >
                {item}
              </li>
            ))}
            {filteredMenu.length === 0 && (
              <li className="no-result">No results found</li>
            )}
          </ul>
        </aside>

        {/* Main Content */}
        <main className="center">
          <div className="doc-content">
            <h1>{pageContent[activePage]?.title || activePage}</h1>
            <div className="page-body">
              {pageContent[activePage] ? (
                pageContent[activePage].content
                  .split("\n")
                  .filter(Boolean)
                  .map((line, idx) => {
                    if (line.startsWith("## ")) {
                      const text = line.replace("## ", "");
                      const id = text
                        .toLowerCase()
                        .replace(/\s+/g, "-")
                        .replace(/[^\w-]/g, "");
                      return (
                        <h2 id={id} key={idx}>
                          {text}
                        </h2>
                      );
                    } else if (line.startsWith("- ")) {
                      return (
                        <ul key={idx}>
                          <li>{line.replace("- ", "")}</li>
                        </ul>
                      );
                    } else if (line.startsWith("```")) {
                      return null;
                    } else {
                      return <p key={idx}>{line}</p>;
                    }
                  })
              ) : (
                <p>Coming soon...</p>
              )}
            </div>
          </div>
        </main>

        {/* Right TOC Sidebar */}
        <aside className="right">
          <h4>On This Page</h4>
          <ul className="toc">
            {(pageContent[activePage]?.content.match(/## .+/g) || []).map(
              (heading, idx) => {
                const text = heading.replace("## ", "");
                const id = text
                  .toLowerCase()
                  .replace(/\s+/g, "-")
                  .replace(/[^\w-]/g, "");
                return (
                  <li key={idx}>
                    <a
                      href={`#${id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        const el = document.getElementById(id);
                        if (el) {
                          el.scrollIntoView({
                            behavior: "smooth",
                            block: "start",
                          });
                        }
                      }}
                    >
                      {text}
                    </a>
                  </li>
                );
              }
            )}
          </ul>
        </aside>
      </div>
    </Layout>
  );
}

export default Docs;
