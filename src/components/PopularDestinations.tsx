import { Box, Typography, Container, Card, CardContent, CardMedia, Button } from "@mui/material";
import LocationOnIcon from '@mui/icons-material/LocationOn';
import { useTranslation } from 'react-i18next';

interface Destination {
  id: number;
  name: string;
  country: string;
  image: string;
  price: string;
  description: string;
}

function PopularDestinations() {
  const { t } = useTranslation();
  
  const destinations: Destination[] = [
    {
      id: 1,
      name: "Paris",
      country: "France",
      image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      price: "From $299",
      description: "City of Light and romance"
    },
    {
      id: 2,
      name: "Tokyo",
      country: "Japan",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=300&h=200&fit=crop",
      price: "From $599",
      description: "Modern metropolis meets tradition"
    },
    {
      id: 3,
      name: "New York",
      country: "USA",
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=300&h=200&fit=crop",
      price: "From $199",
      description: "The city that never sleeps"
    },
    {
      id: 4,
      name: "London",
      country: "UK",
      image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=300&h=200&fit=crop",
      price: "From $399",
      description: "Rich history and royal charm"
    },
    {
      id: 5,
      name: "Dubai",
      country: "UAE",
      image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=300&h=200&fit=crop",
      price: "From $499",
      description: "Luxury and modern architecture"
    },
    {
      id: 6,
      name: "Sydney",
      country: "Australia",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=300&h=200&fit=crop",
      price: "From $799",
      description: "Harbor city with iconic landmarks"
    }
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 0, mt: 5, border: 2, borderColor: 'divider', borderRadius: 10, boxShadow: 1, p: 4 }}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography 
          variant="h4" 
          sx={{ 
            fontWeight: 'bold', 
            color: 'text.primary', 
            mb: 1,
            fontFamily: '"Playfair Display", serif'
          }}
        >
          {t('destinations.popularDestinations')}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {t('destinations.discoverPlaces')}
        </Typography>
      </Box>

      <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: { 
          xs: 'repeat(2, 1fr)', 
          sm: 'repeat(3, 1fr)', 
          md: 'repeat(4, 1fr)',
          lg: 'repeat(6, 1fr)'
        }, 
        gap: 2
      }}>
        {destinations.map((destination) => (
          <Card 
            key={destination.id}
            sx={{ 
              height: '100%', 
              cursor: 'pointer',
              borderRadius: 4,
              transition: 'transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: 2,
                borderRadius: 4
              }
            }}
          >
            <CardMedia
              component="img"
              height="120"
              image={destination.image}
              alt={destination.name}
              sx={{ objectFit: 'cover' }}
            />
            <CardContent sx={{ p: 1.5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                <LocationOnIcon sx={{ color: 'primary.main', fontSize: '14px', mr: 0.25 }} />
                <Typography 
                  variant="subtitle1" 
                  sx={{ 
                    fontWeight: 'bold', 
                    color: 'text.primary',
                    fontFamily: '"Playfair Display", serif',
                    fontSize: '0.9rem'
                  }}
                >
                  <Button onClick={()=>console.log(destination.name.toLowerCase().replace(' ', ''))}>dest</Button>
                  {t(`destinations.${destination.name.toLowerCase().replace(' ', '')}.name`)}
                </Typography>
              </Box>
              
              <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block' }}>
                {t(`destinations.${destination.name.toLowerCase().replace(' ', '')}.country`)}
              </Typography>
              
              <Typography variant="caption" sx={{ mb: 1, color: 'text.secondary', display: 'block', fontSize: '0.7rem' }}>
                {t(`destinations.${destination.name.toLowerCase().replace(' ', '')}.description`)}
              </Typography>
              
              <Typography variant="subtitle2" sx={{ color: 'primary.main', fontWeight: 'bold', fontSize: '0.8rem' }}>
                {t('destinations.from')} {destination.price}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Container>
  );
}

export default PopularDestinations;
