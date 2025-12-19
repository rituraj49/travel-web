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
    <Box sx={{ bgcolor: 'white', py: { xs: 6, md: 10 } }}>
      <Container maxWidth="xl">
        {/* Section Header */}
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant="overline"
            sx={{
              color: '#6366f1',
              fontWeight: 700,
              letterSpacing: '0.1em',
              fontSize: '0.875rem',
              mb: 1,
              display: 'block'
            }}
          >
            EXPLORE THE WORLD
          </Typography>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 800,
              color: '#1e293b',
              mb: 2,
              fontSize: { xs: '2rem', md: '2.5rem' }
            }}
          >
            {t('destinations.popularDestinations')}
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: '#64748b',
              maxWidth: '600px',
              mx: 'auto',
              fontSize: '1.1rem'
            }}
          >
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
                  <LocationOnIcon sx={{ color: 'secondary.main', fontSize: '14px', mr: 0.25 }} />
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontWeight: 'bold',
                      color: 'text.primary',
                      fontFamily: '"Playfair Display", serif',
                      fontSize: '0.9rem'
                    }}
                  >
                    {t(`destinations.${destination.name.toLowerCase().replace(' ', '')}.name`)}
                  </Typography>
                </Box>

                <Typography variant="caption" color="text.secondary" sx={{ mb: 0.5, display: 'block' }}>
                  {t(`destinations.${destination.name.toLowerCase().replace(' ', '')}.country`)}
                </Typography>

                <Typography variant="caption" sx={{ mb: 1, color: 'text.secondary', display: 'block', fontSize: '0.7rem' }}>
                  {t(`destinations.${destination.name.toLowerCase().replace(' ', '')}.description`)}
                </Typography>

                <Typography variant="subtitle2" sx={{ color: 'secondary.main', fontWeight: 'bold', fontSize: '0.8rem' }}>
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
