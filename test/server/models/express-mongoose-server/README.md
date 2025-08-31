# Express Mongoose Server

This project is a simple Express server that uses Mongoose to manage articles. It provides a RESTful API for creating, retrieving, updating, and deleting articles.

## Project Structure

```
express-mongoose-server
├── src
│   ├── app.js                # Entry point of the application
│   ├── models
│   │   └── Article.js        # Mongoose schema for Article model
│   ├── routes
│   │   └── articles.js       # Routes for article-related endpoints
│   └── controllers
│       └── articlesController.js # Business logic for article routes
├── package.json              # npm configuration file
├── .env                      # Environment variables
└── README.md                 # Project documentation
```

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd express-mongoose-server
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the root directory and add your MongoDB connection string:
   ```
   MONGODB_URI=<your-mongodb-connection-string>
   ```

4. **Start the server:**
   ```
   npm start
   ```

## Usage

The server exposes the following endpoints for managing articles:

- `POST /articles` - Create a new article
- `GET /articles` - Retrieve all articles
- `GET /articles/:id` - Retrieve a single article by ID
- `PUT /articles/:id` - Update an article by ID
- `DELETE /articles/:id` - Delete an article by ID

## License

This project is licensed under the MIT License.