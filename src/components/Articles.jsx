import React, { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  Grid,
  Chip,
  Fade,
  Slide,
  useTheme,
  useMediaQuery,
  alpha,
  Button,
  Stack
} from '@mui/material';
import {
  Search,
  MenuBook,
  Article
} from '@mui/icons-material';
import Container from './pages/container';
import ArticleCard from './pages/ArticlesCard';
import { sampleArticles } from './data/data';

export default function ArticlesPage() {
  const [search, setSearch] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [articlesPerPage] = useState(7); // Number of articles per page
  
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const filteredArticles = sampleArticles.filter((article) => {
    const matchesSearch = 
      article.title.toLowerCase().includes(search.toLowerCase()) ||
      article.description.toLowerCase().includes(search.toLowerCase());
    
    return matchesSearch;
  });

 
  const indexOfLastArticle = currentPage * articlesPerPage;
  const indexOfFirstArticle = indexOfLastArticle - articlesPerPage;
  const currentArticles = filteredArticles.slice(indexOfFirstArticle, indexOfLastArticle);
  const totalPages = Math.ceil(filteredArticles.length / articlesPerPage);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' }); 
  };


  const handleSearchChange = (e) => {
    setSearch(e.target.value);
    setCurrentPage(1);
  };

  return (
    <Box 
      sx={{
        minHeight: '100vh',
        background: `linear-gradient(to bottom, ${theme.palette.background.default}, ${alpha(theme.palette.text.secondary, 0.05)})`
      }}
    >
      <Container>
        <Box sx={{ py: 8 }}>
        
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Slide in timeout={500} direction="down">
              <Chip
                icon={<MenuBook sx={{ fontSize: 16 }} />}
                label="Expert Guidance"
                variant="outlined"
                sx={{
                  mb: 3,
                  backgroundColor: alpha(theme.palette.primary.main, 0.05),
                  borderColor: alpha(theme.palette.primary.main, 0.2),
                  color: 'primary.main',
                  '& .MuiChip-icon': {
                    color: 'primary.main'
                  }
                }}
              />
            </Slide>  
            <Fade in timeout={800}>
              <Typography 
                variant={isMobile ? "h3" : "h2"} 
                component="h1"
                sx={{ 
                  fontWeight: 700,
                  mb: 2
                }}
              >
                Articles & Resources
              </Typography>
            </Fade>
            <Fade in timeout={1000}>
              <Typography 
                variant="h6" 
                color="text.secondary" 
                sx={{ 
                  maxWidth: 600, 
                  mx: 'auto',
                  fontWeight: 400
                }}
              >
                Expert insights and guidance to help you navigate your educational journey with confidence.
              </Typography>
            </Fade>
          </Box>

          
          <Box sx={{ mb: 6 }}>
            <Box sx={{ maxWidth: 600, mx: 'auto' }}>
              <TextField
                fullWidth
                type="text"
                placeholder="Search articles by title or topic..."
                value={search}
                onChange={handleSearchChange}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search sx={{ color: 'text.secondary' }} />
                    </InputAdornment>
                  ),
                  sx: {
                    height: 56,
                    fontSize: '1rem',
                    boxShadow: theme.shadows[1],
                    '& .MuiOutlinedInput-notchedOutline': {
                      border: 'none'
                    }
                  }
                }}
              />
            </Box>
          </Box>


          <Fade in timeout={300}>
            <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="body1" color="text.secondary">
                {filteredArticles.length} {filteredArticles.length === 1 ? 'article' : 'articles'} found
              </Typography>
              {totalPages > 1 && (
                <Typography variant="body2" color="text.secondary">
                  Page {currentPage} of {totalPages}
                </Typography>
              )}
            </Box>
          </Fade>

        
          {currentArticles.length > 0 ? (
            <>
              <Grid container spacing={3}>
                {currentArticles.map((article, index) => (
                  <Grid item xs={12} sm={6} md={4} key={article.id}>
                    <Slide in timeout={500 + index * 100} direction="up">
                      <Box>
                        <ArticleCard
                          id={article.id}
                          title={article.title}
                          description={article.description}
                          featuredImage={article.featuredImage}
                          readTime={article.readTime}
                        />
                      </Box>
                    </Slide>
                  </Grid>
                ))}
              </Grid>

            
              {totalPages > 1 && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
                  <Stack direction="row" spacing={1} flexWrap="wrap" justifyContent="center">
                    {Array.from({ length: totalPages }).map((_, index) => (
                      <Button
                        key={index + 1}
                        onClick={() => paginate(index + 1)}
                        variant={currentPage === index + 1 ? "contained" : "outlined"}
                        sx={{
                          minWidth: 40,
                          height: 40,
                          borderRadius: '50%',
                          fontWeight: currentPage === index + 1 ? 700 : 400,
                          backgroundColor: currentPage === index + 1 ? 'primary.main' : 'transparent',
                          color: currentPage === index + 1 ? 'white' : 'text.primary',
                          '&:hover': {
                            backgroundColor: currentPage === index + 1 ? 'primary.dark' : alpha(theme.palette.primary.main, 0.1)
                          }
                        }}
                      >
                        {index + 1}
                      </Button>
                    ))}
                  </Stack>
                </Box>
              )}
            </>
          ) : (
            <Fade in timeout={500}>
              <Box sx={{ textAlign: 'center', py: 10 }}>
                <Box 
                  sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 64,
                    height: 64,
                    borderRadius: '50%',
                    backgroundColor: 'action.hover',
                    mb: 3
                  }}
                >
                  <Search sx={{ fontSize: 32, color: 'text.secondary' }} />
                </Box>
                <Typography variant="h5" component="h3" sx={{ mb: 1 }}>
                  No articles found
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  Try adjusting your search or filter to find what you're looking for.
                </Typography>
              </Box>
            </Fade>
          )}
        </Box>
      </Container>
    </Box>
  );
}