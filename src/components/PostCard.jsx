import React, { useState } from 'react';
import { Card, CardContent, Typography, Box, Divider, TextField, Button } from '@mui/material';
import { MessageCircle } from 'lucide-react';

const PostCard = ({ post, onAnswerSubmit, isExpert }) => {
  const [answerContent, setAnswerContent] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (answerContent.trim() && onAnswerSubmit) {
      onAnswerSubmit(post.id, answerContent);
      setAnswerContent('');
    }
  };

  return (
    <Card sx={{ mb: 3, borderRadius: '12px', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }}>
      <CardContent>
        <Typography variant="h6" fontWeight="bold" gutterBottom>{post.title}</Typography>
        <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>
          Posted by {post.farmerName} • {new Date(post.createdAt).toLocaleDateString()}
        </Typography>
        <Typography variant="body1" sx={{ mb: 3 }}>{post.description}</Typography>
        
        <Divider sx={{ mb: 2 }} />
        
        <Box display="flex" alignItems="center" mb={2}>
          <MessageCircle size={20} style={{ marginRight: '8px', color: '#0984e3' }} />
          <Typography variant="subtitle1" fontWeight="bold">Answers ({post.answers?.length || 0})</Typography>
        </Box>

        {post.answers && post.answers.length > 0 ? (
          <Box sx={{ bgcolor: '#f8f9fa', p: 2, borderRadius: '8px', mb: 2 }}>
            {post.answers.map((answer) => (
              <Box key={answer.id} sx={{ mb: 2 }}>
                <Typography variant="subtitle2" fontWeight="bold" color="primary">{answer.expertName} (Expert)</Typography>
                <Typography variant="body2">{answer.content}</Typography>
                <Typography variant="caption" color="textSecondary">{new Date(answer.answeredAt).toLocaleDateString()}</Typography>
              </Box>
            ))}
          </Box>
        ) : (
          <Typography variant="body2" color="textSecondary" sx={{ mb: 2 }}>No expert answers yet.</Typography>
        )}

        {isExpert && (
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              size="small"
              placeholder="Write your expert advice here..."
              variant="outlined"
              value={answerContent}
              onChange={(e) => setAnswerContent(e.target.value)}
              sx={{ mb: 1 }}
            />
            <Button type="submit" variant="contained" size="small" sx={{ bgcolor: '#0984e3' }}>Submit Answer</Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
};

export default PostCard;
