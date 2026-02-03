import api from '../services/api';
import React, { useState, useEffect } from 'react';
import { Container, Box } from '@mui/material';
import Navbar from '../components/Navbar';
import CreatePost from '../components/CreatePost';
import PostCard from '../components/PostCard';

const BACKEND_URL = process.env.REACT_APP_API_URL;

const Feed = () => {
  const [posts, setPosts] = useState([]); 
  const username = localStorage.getItem('username');

  const fetchPosts = async () => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/posts`);
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setPosts(data);
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`${BACKEND_URL}/api/posts/${id}`, { method: 'DELETE' });
      if (res.ok) {
        // Use a functional update to ensure you have the latest state
        setPosts(prevPosts => prevPosts.filter(p => p._id !== id));
      }
    } catch (err) {
      console.error("Delete error:", err);
    }
  };

  const handleLike = async (id) => {
    try {
      await fetch(`${BACKEND_URL}/api/posts/${id}/like`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username })
      });
      fetchPosts(); 
    } catch (err) {
      console.error("Like error:", err);
    }
  };

  return (
    <Box sx={{ bgcolor: '#f4f7f6', minHeight: '100vh' }}>
      <Navbar />
      <Container maxWidth="sm" sx={{ mt: 4, pb: 4 }}> 
        <CreatePost setPosts={setPosts} />
        {/* Safety check: Only map if posts is an array */}
        {Array.isArray(posts) && posts.map((post) => (
          <PostCard 
            key={post._id} 
            post={post} 
            onLike={handleLike} 
            onDelete={handleDelete} 
          />
        ))}
      </Container>
    </Box>
  );
};

export default Feed;