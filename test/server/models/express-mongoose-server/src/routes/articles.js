const express = require('express');
const router = express.Router();
const articlesController = require('../controllers/articlesController');

// Create a new article
router.post('/', articlesController.createArticle);

// Get all articles
router.get('/', articlesController.getAllArticles);

// Get a single article by ID
router.get('/:id', articlesController.getArticleById);

// Update an article by ID
router.put('/:id', articlesController.updateArticle);

// Delete an article by ID
router.delete('/:id', articlesController.deleteArticle);

module.exports = router;