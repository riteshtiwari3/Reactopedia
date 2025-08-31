const mongoose = require('mongoose');

const AuthorSchema = new mongoose.Schema({
  name: { type: String },
  image: { type: String }
});

const ArticleSchema = new mongoose.Schema({
  title: String,
  content: String,
  author: String,
  image: String,
  author: AuthorSchema,
  externalLink: String,
  likes: { type: Number, default: 0 },
  comments: { type: Number, default: 0 },
  shares: { type: Number, default: 0 },
  views: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

// Prevents OverwriteModelError in development
module.exports = mongoose.models.Article || mongoose.model('Article', ArticleSchema);
