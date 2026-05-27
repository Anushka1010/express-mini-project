import axios from 'axios';
import { useState } from 'react';

export default function YourPosts() {
  const [searchName, setSearchName] = useState('');
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Tracks which post ID is actively being edited, and its temporary input text
  const [editingId, setEditingId] = useState(null);
  const [editContent, setEditContent] = useState('');

  // Search/Filter function
  async function handleSearch(e) {
    e.preventDefault();
    if (!searchName.trim()) return;
    setIsLoading(true);
    setError('');
    
    try {
      const response = await axios.get(`http://localhost:5000/posts/user/${searchName}`);
      setPosts(response.data);
    } catch (err) {
      console.error(err);
      setError('Could not load posts for this user.');
    } finally {
      setIsLoading(false);
    }
  }

  // Save updated text content to backend
  async function handleUpdate(postId) {
    try {
      await axios.put(`http://localhost:5000/posts/${postId}`, { content: editContent });
      
      // Update local UI state array directly to show changes immediately
      setPosts(posts.map(p => p.id === postId ? { 
        ...p, 
        content: editContent, 
        recent_edit: { seconds: Math.floor(Date.now() / 1000) } // Simulate new timestamp
      } : p));
      
      setEditingId(null);
    } catch (err) {
      console.error(err);
      alert('Failed to update post.');
    }
  }

  // Delete post completely
  async function handleDelete(postId) {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    try {
      await axios.delete(`http://localhost:5000/posts/${postId}`);
      // Remove deleted item directly from the local UI array
      setPosts(posts.filter(p => p.id !== postId));
    } catch (err) {
      console.error(err);
      alert('Failed to delete post.');
    }
  }

  return (
    <div className="posts-page" style={{ fontFamily: 'sans-serif', padding: '20px' }}>
      <header className="posts-header">
        <h1>Manage Your Posts</h1>
      </header>

      {/* Filter Form bar */}
      <form onSubmit={handleSearch} style={{ marginBottom: '30px', display: 'flex', gap: '10px', maxWidth: '400px' }}>
        <input 
          type="text"
          placeholder="Enter name to filter..."
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
          style={{ flex: 1, padding: '10px', border: '1px solid #ccc', borderRadius: '4px' }}
          required
        />
        <button type="submit" style={{ padding: '10px 15px', background: '#333', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
          Search
        </button>
      </form>

      {isLoading && <p className="status-message">Loading posts...</p>}
      {error && <p className="status-message error-message">{error}</p>}
      {!isLoading && !error && posts.length === 0 && !searchName && <p className="status-message">No posts found for this user.</p>}

      {/* Posts Display Grid Layout */}
      <div className="posts-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
        {posts.map(post => (
          <article className="post-card" key={post.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div>
              {editingId === post.id ? (
                <textarea 
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  style={{ width: '100%', padding: '5px', boxSizing: 'border-box', minHeight: '80px', fontFamily: 'sans-serif' }}
                />
              ) : (
                <h2>{post.content}</h2>
              )}
              <p className="post-creator" style={{ color: '#555', fontSize: '0.9rem' }}>By: {post.name}</p>
            </div>

            <div>
              <p className="post-recent-edit" style={{ fontSize: '0.85rem', color: '#777', margin: '10px 0' }}>
                {post.likes ?? 0} likes • {post.recent_edit?.seconds ? new Date(post.recent_edit.seconds * 1000).toLocaleDateString() : 'Just now'}
              </p>

              {/* Action Buttons Interface Controls */}
              <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                {editingId === post.id ? (
                  <>
                    <button onClick={() => handleUpdate(post.id)} style={{ padding: '5px 10px', background: '#22c55e', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Save</button>
                    <button onClick={() => setEditingId(null)} style={{ padding: '5px 10px', background: '#ccc', color: '#333', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button onClick={() => { setEditingId(post.id); setEditContent(post.content); }} style={{ padding: '5px 10px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Edit</button>
                    <button onClick={() => handleDelete(post.id)} style={{ padding: '5px 10px', background: '#ef4444', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
                  </>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
