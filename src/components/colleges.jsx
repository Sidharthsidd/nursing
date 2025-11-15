import React from 'react';
import {
  Box,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Grid,
  Chip,
  Button,
  Container,
  Rating,
  Stack
} from '@mui/material';
import {
  School as SchoolIcon,
  LocationOn as LocationOnIcon,
  EmojiEvents as TrophyIcon
} from '@mui/icons-material';

export default function TopColleges() {
  const colleges = [
    {
      rank: 1,
      name: "Massachusetts Institute of Technology",
      location: "Cambridge, MA",
      rating: 4.9,
      description: "World-leading institution in technology and innovation",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=400&h=250&fit=crop"
    },
    {
      rank: 2,
      name: "Stanford University",
      location: "Stanford, CA",
      rating: 4.9,
      description: "Premier research university in Silicon Valley",
      image: "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b?w=400&h=250&fit=crop"
    },
    {
      rank: 3,
      name: "Harvard University",
      location: "Cambridge, MA",
      rating: 4.8,
      description: "Oldest institution of higher learning in the US",
      image: "https://images.unsplash.com/photo-1519452635265-7b1fbfd1e4e0?w=400&h=250&fit=crop"
    },
    {
      rank: 4,
      name: "California Institute of Technology",
      location: "Pasadena, CA",
      rating: 4.8,
      description: "Elite science and engineering institution",
      image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&h=250&fit=crop"
    },
    {
      rank: 5,
      name: "University of Oxford",
      location: "Oxford, UK",
      rating: 4.8,
      description: "World's oldest English-speaking university",
      image: "https://images.unsplash.com/photo-1543679079-b0b48d1ef735?w=400&h=250&fit=crop"
    },
    {
      rank: 6,
      name: "University of Cambridge",
      location: "Cambridge, UK",
      rating: 4.8,
      description: "Historic university with exceptional academic excellence",
      image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400&h=250&fit=crop"
    },
    {
      rank: 7,
      name: "Princeton University",
      location: "Princeton, NJ",
      rating: 4.7,
      description: "Prestigious Ivy League research university",
      image: "https://images.unsplash.com/photo-1590579491624-f98f36d4c763?w=400&h=250&fit=crop"
    },
    {
      rank: 8,
      name: "Yale University",
      location: "New Haven, CT",
      rating: 4.7,
      description: "Historic Ivy League institution with rich traditions",
      image: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=400&h=250&fit=crop"
    },
    {
      rank: 9,
      name: "Columbia University",
      location: "New York, NY",
      rating: 4.7,
      description: "Ivy League university in the heart of NYC",
      image: "https://images.unsplash.com/photo-1576495199011-eb94736d05d6?w=400&h=250&fit=crop"
    },
    {
      rank: 10,
      name: "University of Chicago",
      location: "Chicago, IL",
      rating: 4.7,
      description: "Renowned for rigorous academics and research",
      image: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?w=400&h=250&fit=crop"
    }
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #e3f2fd 0%, #ffffff 50%, #f3e5f5 100%)',
        py: 6,
        px: 2
      }}
    >
      <Container maxWidth="lg">
    
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Stack direction="row" alignItems="center" justifyContent="center" spacing={2} mb={2}>
            <TrophyIcon sx={{ fontSize: 48, color: 'primary.main' }} />
            <Typography variant="h3" component="h1" fontWeight="bold" color="text.primary">
              Top 10 Colleges
            </Typography>
          </Stack>
          <Typography variant="h6" color="text.secondary" maxWidth="600px" mx="auto">
            Discover the world's most prestigious institutions of higher learning
          </Typography>
        </Box>

        
        <Grid container spacing={3}>
          {colleges.map((college) => (
            <Grid item xs={12} sm={6} key={college.rank}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: 6
                  }
                }}
              >
                <Box sx={{ position: 'relative' }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={college.image}
                    alt={college.name}
                    sx={{ objectFit: 'cover' }}
                  />
                  <Chip
                    label={`#${college.rank}`}
                    color="primary"
                    sx={{
                      position: 'absolute',
                      top: 16,
                      left: 16,
                      fontWeight: 'bold',
                      fontSize: '1rem'
                    }}
                  />
                </Box>

                <CardContent sx={{ flexGrow: 3, display: 'flex', flexDirection: 'column' }}>
                  <Typography variant="h6" component="h2" fontWeight="bold" gutterBottom>
                    {college.name}
                  </Typography>

                  <Stack direction="row" spacing={2} alignItems="center" mb={2}>
                    <Stack direction="row" spacing={0.5} alignItems="center">
                      <LocationOnIcon sx={{ fontSize: 18, color: 'text.secondary' }} />
                      <Typography variant="body2" color="text.secondary">
                        {college.location}
                      </Typography>
                    </Stack>

                    <Stack direction="row" spacing={0.5} alignItems="center">
                      <Rating value={college.rating} precision={0.1} size="small" readOnly />
                      <Typography variant="body2" fontWeight="600" color="text.primary">
                        {college.rating}
                      </Typography>
                    </Stack>
                  </Stack>

                  <Typography variant="body2" color="text.secondary" mb={3}>
                    {college.description}
                  </Typography>

                  <Button
                    variant="contained"
                    fullWidth
                    startIcon={<SchoolIcon />}
                    sx={{ mt: 'auto' }}
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}