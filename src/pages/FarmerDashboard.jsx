import React, { useState, useEffect, useContext } from 'react';
import { Container, Typography, Box, TextField, Button, Grid, Paper } from '@mui/material';
import { AuthContext } from '../context/AuthContext';
import { getFarmerPosts, createPost } from '../services/dataService';
import PostCard from '../components/PostCard';

const FarmerDashboard = () => {
  const { currentUser } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const loadPosts = React.useCallback(async () => {
    if (!currentUser?.id) return;
    try {
      const response = await getFarmerPosts(currentUser.id);
      setPosts(response.data.content);
    } catch (error) {
      console.error("Failed to load posts", error);
    }
  }, [currentUser?.id]);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createPost({ title, description, farmerId: currentUser.id });
      setTitle('');
      setDescription('');
      loadPosts();
    } catch (error) {
      console.error("Failed to create post", error);
    }
  };

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>Welcome, {currentUser?.name}</Typography>
      
      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          <Typography variant="h5" sx={{ mb: 3 }}>Your Questions</Typography>
          {posts.length > 0 ? (
            posts.map(post => <PostCard key={post.id} post={post} />)
          ) : (
            <Typography>You haven't asked any questions yet.</Typography>
          )}
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Paper className="glass-panel" sx={{ p: 4 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>Ask an Expert</Typography>
            <form onSubmit={handleSubmit}>
              <TextField fullWidth label="Question Title" variant="outlined" margin="normal" required
                         value={title} onChange={e => setTitle(e.target.value)} />
              <TextField fullWidth label="Describe your issue" variant="outlined" margin="normal" required multiline rows={4}
                         value={description} onChange={e => setDescription(e.target.value)} />
              <Button type="submit" fullWidth variant="contained" sx={{ mt: 2, bgcolor: '#00b894' }}>Post Question</Button>
            </form>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default FarmerDashboard;
