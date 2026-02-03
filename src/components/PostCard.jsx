
import React, { useState } from 'react';
import { Card, CardHeader, CardContent, CardMedia, CardActions, Typography, Avatar, Button, IconButton, TextField, Box, Divider } from '@mui/material';
import { FavoriteBorder, Favorite, ChatBubbleOutline, Send } from '@mui/icons-material';

// Use your deployed backend URL directly
const BACKEND_URL = process.env.REACT_APP_API_URL;

const PostCard = ({ post, onLike, onDelete }) => {
  const [commentText, setCommentText] = useState("");
  const [showComments, setShowComments] = useState(false);
  const [localComments, setLocalComments] = useState(post.comments || []);
  const currentUser = localStorage.getItem('username');

  const handleComment = async () => {
    if (!commentText.trim()) return;

    try {
      const res = await fetch(`${BACKEND_URL}/api/posts/${post._id}/comment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: currentUser, text: commentText })
      });

      if (res.ok) {
        const updatedPost = await res.json();
        setLocalComments(updatedPost.comments);
        setCommentText("");
      }
    } catch (err) {
      console.error("Comment error:", err);
    }
  };

  // Fix image URLs
  const imageUrl = post.image ? post.image.replace("http://localhost:5000", BACKEND_URL) : null;

  return (
    <Card sx={{ mb: 3, borderRadius: 4 }}>
      <CardHeader
        avatar={<Avatar sx={{ bgcolor: '#f50057' }}>{post.username?.[0] || "?"}</Avatar>}
        title={<strong>{post.username}</strong>}
        action={
          post.username === currentUser && (
            <Button size="small" onClick={() => onDelete(post._id)} sx={{ opacity: 0.6 }}>delete</Button>
          )
        }
      />
      {imageUrl && (
        <CardMedia 
          component="img" 
          image={imageUrl} 
          sx={{ maxHeight: 400, objectFit: 'contain', bgcolor: '#000' }} 
        />
      )}
      <CardContent><Typography>{post.text}</Typography></CardContent>

      <CardActions sx={{ borderTop: '1px solid #eee' }}>
        <IconButton onClick={() => onLike(post._id)}>
          {post.likes?.includes(currentUser) ? <Favorite color="error" /> : <FavoriteBorder />}
          <Typography variant="caption" sx={{ ml: 1 }}>{post.likes?.length || 0}</Typography>
        </IconButton>
        <IconButton onClick={() => setShowComments(!showComments)}>
          <ChatBubbleOutline />
          <Typography variant="caption" sx={{ ml: 1 }}>{localComments.length}</Typography>
        </IconButton>
      </CardActions>

      {showComments && (
        <Box sx={{ p: 2, bgcolor: '#fafafa' }}>
          <Divider sx={{ mb: 2 }} />
          {localComments.map((c, index) => (
            <Box key={index} sx={{ mb: 1 }}>
              <Typography variant="caption" sx={{ fontWeight: 'bold' }}>{c.username}</Typography>
              <Typography variant="body2">{c.text}</Typography>
            </Box>
          ))}
          <Box sx={{ display: 'flex', mt: 2, gap: 1 }}>
            <TextField 
              fullWidth size="small" placeholder="Write a comment..." 
              value={commentText} onChange={(e) => setCommentText(e.target.value)} 
            />
            <IconButton color="primary" onClick={handleComment}><Send /></IconButton>
          </Box>
        </Box>
      )}
    </Card>
  );
};

export default PostCard;