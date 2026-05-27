import express from 'express';
import { fetchAllPosts, createPost, fetchPostById, fetchPostByUser, updatePost } from '../db/posts.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const posts = await fetchAllPosts();
    console.log("1")
    console.log(posts)
    res.status(200).json(posts);
  } catch (error) {
    console.error('Error getting posts:', error);
    res.status(500).json({ message: 'Error getting posts' });
  }
});

router.post('/', async (req, res) => {
  try {
    const { name, content } = req.body;
    if (!name || !content) {
      return res.status(400).json({ message: 'Name and content are required fields.' });
    }
    const newPostId = await createPost({ name, content });
    res.status(201).json({ id: newPostId, message: 'Post created successfully!' });

  } catch (error) {
    console.error('Error creating post:', error);
    res.status(500).json({ message: 'Error creating post' });
  }
});


////

router.get('/:id', async (req, res) => {
  try {
    const post = await fetchPostById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.status(200).json(post);
  } catch (error) {
    console.error('Error getting post:', error);
    res.status(500).json({ message: 'Error getting post' });
  }
});

router.get('/:name', async (req, res) => {
  try {
    const posts = await fetchPostByUser(req.params.name);

    if (!posts || posts.length === 0) {
      return res.status(404).json({ message: 'Posts not found' });
    }

    res.status(200).json(posts);
  } catch (error) {
    console.error('Error getting posts:', error);
    res.status(500).json({ message: 'Error getting posts' });
  }
});

router.patch('/:id/edit', async (req, res) => {
  const { input } = req.body;

  try {
    const updatedPost = await updatePost(req.params.id, input);

    if (!updatedPost) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.status(200).json(updatedPost);
  } catch (error) {
    console.error('Error updating post content:', error);
    res.status(500).json({
      message: 'Error updating post content',
      error: error.message,
      code: error.code,
    });
  }
});

export default router;