import { Box, Typography, Container, Card, CardContent, CardMedia } from "@mui/material";
import FlightIcon from '@mui/icons-material/Flight';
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

        {/* Destinations Grid - New Horizontal Card Layout */}
        <Box sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)'
          },
          gap: 3
        }}>
          {destinations.map((destination) => (
            <Card
              key={destination.id}
              sx={{
                height: '100%',
                cursor: 'pointer',
                borderRadius: 3,
                overflow: 'hidden',
                border: '1px solid #e2e8f0',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 20px 40px rgba(99, 102, 241, 0.15)',
                  '& .destination-image': {
                    transform: 'scale(1.1)',
                  }
                }
              }}
            >
              <Box sx={{ position: 'relative', overflow: 'hidden', height: 200 }}>
                <CardMedia
                  component="img"
                  height="200"
                  image={destination.image}
                  alt={destination.name}
                  className="destination-image"
                  sx={{
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease'
                  }}
                />
                {/* Overlay Badge */}
                <Box sx={{
                  position: 'absolute',
                  top: 16,
                  right: 16,
                  bgcolor: 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(10px)',
                  px: 2,
                  py: 0.75,
                  borderRadius: 50,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5
                }}>
                  <FlightIcon sx={{ fontSize: 14, color: '#6366f1' }} />
                  <Typography variant="caption" sx={{ fontWeight: 700, color: '#6366f1', fontSize: '0.75rem' }}>
                    {destination.price}
                  </Typography>
                </Box>
              </Box>

              <CardContent sx={{ p: 3 }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 700,
                    color: '#1e293b',
                    mb: 0.5,
                    fontSize: '1.25rem'
                  }}
                >
                  {t(`destinations.${destination.name.toLowerCase().replace(' ', '')}.name`)}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    color: '#94a3b8',
                    mb: 1.5,
                    fontWeight: 600,
                    fontSize: '0.875rem'
                  }}
                >
                  {t(`destinations.${destination.name.toLowerCase().replace(' ', '')}.country`)}
                </Typography>

                <Typography
                  variant="body2"
                  sx={{
                    color: '#64748b',
                    lineHeight: 1.6
                  }}
                >
                  {t(`destinations.${destination.name.toLowerCase().replace(' ', '')}.description`)}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Container>
    </Box>
  );
}

export default PopularDestinations;
