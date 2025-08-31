const mongoose = require('mongoose');

const ArticleSchema = new mongoose.Schema({
  title:      { type: String, required: true },
  content:    { type: String, required: true },
  image:      { type: String, default: "https://reactjs.org/logo-og.png" },
  externalLink: { type: String, default: null },
  date:       { type: Date, default: Date.now },
  likes:      { type: Number, default: 0 },
  views:      { type: Number, default: 0 },
  comments:   { type: Number, default: 0 },
  shares:     { type: Number, default: 0 }
});

// Prevents OverwriteModelError in development
module.exports = mongoose.models.Article || mongoose.model('Article', ArticleSchema);