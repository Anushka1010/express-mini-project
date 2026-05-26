// Import the express module
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import postsRouter from './routes/posts.js';

dotenv.config();

// Create an instance of the express application
const app=express();
// Specify a port number for the server
const port = 5000;

// use middleware to parse json request bodies
app.use(cors());
app.use(express.json());
app.use('/posts', postsRouter);

// Start the server and listen to the port
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

// if no nodemon installed:     "start": "node app.js"