import axios from 'axios';
import { useState } from 'react';

export default function Home() {
  const [name, setName] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage('');

    try {
      const response = await axios.post('http://localhost:5000/posts', {
        name: name,
        content: content,
      });

      if (response.status === 201) {
        setMessage('Post created successfully!');
        setName(''); 
        setContent(''); 
      }
    } catch (err) {
      console.error(err);
      setMessage('Failed to create post. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="posts-page" style={{ fontFamily: 'sans-serif', padding: '20px' }}>
      <header className="posts-header">
        <h1>Create Post</h1>
      </header>

      <div style={{ maxWidth: '580px', margin: '0 auto' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <article className="post-card" style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px' }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px' }}>Your Name</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              required 
              placeholder="Enter your unique name here"
              style={{ width: '100%', padding: '10px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc', marginBottom: '15px', fontFamily: 'sans-serif' }}
            />

            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px' }}>Post Content</label>
            <textarea 
              value={content} 
              onChange={(e) => setContent(e.target.value)} 
              required 
              rows="5"
              placeholder="Share your thoughts!"
              style={{ width: '100%', padding: '10px', boxSizing: 'border-box', borderRadius: '4px', border: '1px solid #ccc', resize: 'vertical', fontFamily: 'sans-serif' }}
            />
          </article>

          <button 
            type="submit" 
            disabled={isSubmitting}
            style={{ padding: '12px', background: '#333', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem' }}
          >
            {isSubmitting ? 'Posting...' : 'Create Post'}
          </button>
        </form>

        {message && (
          <p className="status-message" style={{ textAlign: 'center', marginTop: '20px', fontWeight: 'bold' }}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
