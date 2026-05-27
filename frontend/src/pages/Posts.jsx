import axios from 'axios';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function Posts() {
  const [posts, setPosts] = useState([]);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function getPosts() {
      try {
        const response = await axios('http://localhost:5000/posts');
        console.log("2")
        console.log(response);
        setPosts(response.data);
      } catch (err) {
        console.error(err);
        setError('Could not load posts.');
      } finally {
        setIsLoading(false);
      }
    }

    getPosts();
  }, []);

  return (
    <div className="posts-page" style={{ fontFamily: 'sans-serif', padding: '20px' }}>
        <header className="posts-header">
        <h1>Posts</h1>
        </header>
        
        {isLoading && <p className="statSus-message">Loading posts...</p>}
        {error && <p className="status-message error-message">{error}</p>}
        {!isLoading && !error && posts.length === 0 && <p className="status-message">No posts found yet.</p>}
        
        <div className="posts-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
        {posts.map(post => (
            <article className="post-card" key={post.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
            <h2>{post.content}</h2>
            <p className="post-creator">By: {post.name}</p>
            
            <p className="post-recent-edit">
                {post.likes ?? 0} likes • {post.recent_edit?.seconds 
                ? new Date(post.recent_edit.seconds * 1000).toLocaleDateString() 
                : ''}
            </p>
            </article>
        ))}
        </div>
    </div>
    )
}