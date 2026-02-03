import React, { useState } from 'react';
import { Paper, TextField, Button, Box, IconButton, Avatar, Typography } from '@mui/material';
import { PhotoCamera } from '@mui/icons-material';

const BACKEND_URL = process.env.REACT_APP_API_URL;

const CreatePost = ({ setPosts }) => {
  const [text, setText] = useState("");
  const [imageFile, setImageFile] = useState(null);

  const handlePost = async () => {
    const user = localStorage.getItem('username'); //
    
    if (!user) {
      alert("Please login first!");
      return;
    }

    if (!text && !imageFile) return;

    const formData = new FormData();
    formData.append("username", user);
    formData.append("text", text);
    if (imageFile) formData.append("image", imageFile); // Handles gallery upload

    try {
      const res = await fetch(`${BACKEND_URL}/api/posts`, {
        method: 'POST',
        body: formData, // Browser handles headers for FormData
      });

      if (res.ok) {
        const newPost = await res.json();
        // Fix image URL for frontend immediately
        if (newPost.image) {
          newPost.image = newPost.image.replace("http://localhost:5000", BACKEND_URL);
        }
        setPosts(prev => [newPost, ...prev]); // Updates the Feed list
        setText(""); 
        setImageFile(null);
      } else {
        console.error("Server error during post creation");
      }
    } catch (err) {
      console.error("Network error:", err);
    }
  };

  return (
    <Paper sx={{ p: 2, mb: 3, borderRadius: 3, boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
      <Box sx={{ display: 'flex', gap: 2 }}>
        <Avatar sx={{ bgcolor: '#1976d2' }}>
          {/* Safety check to prevent crash if username is missing */}
          {localStorage.getItem('username')?.[0] || "?"}
        </Avatar>
        <TextField 
        fullWidth 
        multiline 
        placeholder="What's happening?" 
        variant="standard" 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        InputProps={{ disableUnderline: true }} />
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2, alignItems: 'center' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton color="primary" component="label">
            <input hidden accept="image/*" type="file" onChange={(e) => setImageFile(e.target.files[0])} />
            <PhotoCamera />
          </IconButton>
          {imageFile && <Typography variant="caption">{imageFile.name}</Typography>}
        </Box>
        <Button onClick={handlePost} variant="contained" sx={{ borderRadius: 5, px: 3 }}>Post</Button>
      </Box>
    </Paper>
  );
};

export default CreatePost;