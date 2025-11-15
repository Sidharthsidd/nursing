import React from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Box
} from '@mui/material';
import { ArrowForward } from '@mui/icons-material';


export default function ArticleCard({ 
  title, 
  description, 
  featuredImage,
  readTime = '5 min read'
}) {
  return (
    <Card 
      sx={{
        height: '100%',
        overflow: 'hidden',
        border: 'none',
        boxShadow: 1,
        cursor: 'pointer',
        backgroundColor: 'background.paper',
        transition: 'all 0.3s ease',
        '&:hover': {
          boxShadow: 8,
          '& .MuiCardMedia-root': {
            transform: 'scale(1.1)'
          },
          '& .read-more': {
            opacity: 1
          },
          '& .title': {
            color: 'primary.main'
          }
        }
      }}
    >
      <Box sx={{ position: 'relative', overflow: 'hidden', aspectRatio: '16/10' }}>
        <CardMedia
          component="img"
          image={featuredImage}
          alt={title}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease'
          }}
        />
        <Box 
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)',
            opacity: 0,
            transition: 'opacity 0.3s ease',
            '&:hover': {
              opacity: 1
            }
          }}
        />
      </Box>
      <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="caption" color="text.secondary">
            {readTime}
          </Typography>
        </Box>
        <Typography 
          className="title"
          variant="h6" 
          component="h3"
          sx={{
            mb: 1,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            transition: 'color 0.2s ease'
          }}
        >
          {title}
        </Typography>
        <Typography 
          variant="body2" 
          color="text.secondary"
          sx={{
            mb: 2,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}
        >
          {description}
        </Typography>
        <Box 
          className="read-more"
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            color: 'primary.main',
            opacity: 0,
            transition: 'opacity 0.3s ease',
            pt: 1
          }}
        >
          <Typography variant="caption">Read article</Typography>
          <ArrowForward 
            sx={{ 
              fontSize: 16,
              transition: 'transform 0.3s ease',
              '.MuiCard-root:hover &': {
                transform: 'translateX(4px)'
              }
            }} 
          />
        </Box>
      </CardContent>
    </Card>
  );
}