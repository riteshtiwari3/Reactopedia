const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const articlesRoutes = require('./routes/articles');

dotenv.config();

const app = express();
const cors = require('cors');
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

app.use('/api/articles', articlesRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});



//get

//http GET http://localhost:5000/api/articles

//dlt
//localhost:5000/api/articles/68b00379f859a956e0f12255

//post
//http POST http://localhost:5000/api/articles title="Your Title" content="Your content here" image="https://example.com/image.png" externalLink="https://example.com" date="2024-08-28T12:00:00Z" likes:=0 views:=0 comments:=0 shares:=0

//put
//http PUT http://localhost:5000/api/articles/68affdbde770a1027c68a624 title="hey siri"
