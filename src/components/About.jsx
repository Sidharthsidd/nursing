
import { Container, Typography, Box, Paper, List, ListItem, ListItemIcon, ListItemText } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

export default function AboutPage() {
  const features = [
    'Comprehensive college listings and rankings',
    'Detailed course information',
    'Admission guidance and counseling',
    'Expert articles and resources',
    'Personalized college recommendations',
  ];

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Typography variant="h3" component="h1" gutterBottom fontWeight="bold">
        About Us
      </Typography>
      
      <Paper elevation={0} sx={{ p: 4, mt: 4, bgcolor: 'background.default' }}>
        <Typography variant="body1" paragraph sx={{ fontSize: '1.1rem' }}>
          Welcome to EduPortal, your comprehensive guide to finding the perfect college
          for your educational journey.
        </Typography>
        
        <Typography variant="h5" component="h2" gutterBottom fontWeight="bold" sx={{ mt: 4 }}>
          Our Mission
        </Typography>
        <Typography variant="body1" paragraph color="text.secondary">
          We are dedicated to helping students make informed decisions about their
          higher education by providing detailed information about colleges, courses,
          and admission processes.
        </Typography>
        
        <Typography variant="h5" component="h2" gutterBottom fontWeight="bold" sx={{ mt: 4 }}>
          What We Offer
        </Typography>
        <List>
          {features.map((feature, index) => (
            <ListItem key={index} sx={{ py: 1 }}>
              <ListItemIcon>
                <CheckCircleIcon color="primary" />
              </ListItemIcon>
              <ListItemText primary={feature} />
            </ListItem>
          ))}
        </List>
      </Paper>
    </Container>
  );
}