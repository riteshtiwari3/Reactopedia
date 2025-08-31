// const mongoose = require('mongoose');
// // ...existing code...

// // Connect to MongoDB
// mongoose.connect('mongodb://localhost:27017/reactopedia', {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// }).then(() => console.log('MongoDB connected'))
//   .catch(err => console.error('MongoDB connection error:', err));

// // ...existing code...

// // server/index.js
// const express = require('express');
// const cors = require('cors');

// const app = express();
// app.use(cors());
// app.use(express.json());

// // Sample API route
// app.get('/api/message', (req, res) => {
//   res.json({ message: 'Hello from the backend!' });
// });

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
//  a/file///d%3A/Projects/New%20folder/Reactopedia/test/server/package.json~
 
//  const Article = require('./models/Article');
// // ...existing code...

// app.post('/api/articles', async (req, res) => {
//   try {
//     const article = new Article(req.body);
//     await article.save();
//     res.status(201).json(article);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to save article' });
//   }
// });
// // ...existing code...

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Article = require('./models/Article'); // Adjust path as needed

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/reactopedia', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// POST: Add new article
app.post('/api/articles', async (req, res) => {
  try {
    const article = new Article(req.body);
    await article.save();
    res.status(201).json(article);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET: Get all articles
app.get('/api/articles', async (req, res) => {
  try {
    const articles = await Article.find().sort({ createdAt: -1 });
    res.json(articles);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch articles' });
  }
});

// DELETE: Delete an article by ID
app.delete('/api/articles/:id', async (req, res) => {
  try {
    const article = await Article.findByIdAndDelete(req.params.id);
    if (!article) return res.status(404).json({ error: 'Article not found' });
    res.json({ message: 'Article deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete article' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));