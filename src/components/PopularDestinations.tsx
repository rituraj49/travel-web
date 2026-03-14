import { Box, Typography, Container, Card, CardContent, CardMedia, Button } from "@mui/material";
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
      name: "NewYork",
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
    <Container maxWidth="xl" sx={{ pt: 0, pb: 6 }}>
      <Box sx={{ mb: 6, textAlign: 'left' }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,
            color: '#0f172a',
            mb: 1.5,
            letterSpacing: '-0.02em',
            fontSize: { xs: '1.75rem', md: '2.5rem' }
          }}
        >
          {t('destinations.popularDestinations')}
        </Typography>
        <Typography variant="body1" sx={{ color: '#64748b', fontWeight: 500, fontSize: '1.1rem' }}>
          {t('destinations.discoverPlaces')}
        </Typography>
      </Box>

      <Box sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(3, 1fr)',
          lg: 'repeat(4, 1fr)',
          xl: 'repeat(6, 1fr)'
        },
        gap: 4
      }}>
        {destinations.map((destination, index) => (
          <Card
            key={destination.id}
            className={`fade-in-up stagger-${(index % 6) + 1}`}
            sx={{
              height: '100%',
              cursor: 'pointer',
              borderRadius: '24px',
              border: '1px solid rgba(0,0,0,0.03)',
              boxShadow: 'var(--shadow-sm)',
              transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
              overflow: 'hidden',
              position: 'relative',
              opacity: 0,
              animationFillMode: 'forwards',
              '&:hover': {
                transform: 'translateY(-12px)',
                boxShadow: 'var(--shadow-xl)',
                border: '1px solid rgba(0,0,0,0.05)',
                '& .destination-image': {
                  transform: 'scale(1.1)'
                },
                '& .overlay-content': {
                  transform: 'translateY(-8px)'
                }
              }
            }}
          >
            {/* Image Section */}
            <Box sx={{ position: 'relative', overflow: 'hidden', height: 260 }}>
              <CardMedia
                component="img"
                className="destination-image"
                image={destination.image}
                alt={destination.name}
                sx={{
                  height: '100%',
                  transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
                }}
              />

              {/* Modern Gradient Overlay */}
              <Box
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: '100%',
                  background: 'linear-gradient(to top, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0) 60%)',
                  zIndex: 1
                }}
              />

              <Box
                className="overlay-content"
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  p: 3,
                  zIndex: 2,
                  transition: 'transform 0.4s ease'
                }}
              >
                <Typography
                  variant="h5"
                  sx={{
                    color: 'white',
                    fontWeight: 800,
                    mb: 0.5,
                    fontSize: '1.4rem'
                  }}
                >
                  {destination.name}
                </Typography>
                <Typography
                  variant="body2"
                  sx={{
                    color: 'rgba(255,255,255,0.8)',
                    fontWeight: 500,
                    letterSpacing: '0.02em'
                  }}
                >
                  {destination.country.toUpperCase()}
                </Typography>
              </Box>
            </Box>

            <CardContent sx={{ p: 3, bgcolor: 'white' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Box>
                  <Typography variant="body2" sx={{ color: '#64748b', fontWeight: 600, mb: 0.5 }}>Starting from</Typography>
                  <Typography variant="h5" sx={{ fontWeight: 800, color: '#EF7722' }}>{destination.price}</Typography>
                </Box>
                <Button
                  size="small"
                  sx={{
                    borderRadius: '100px',
                    px: 3,
                    py: 1,
                    textTransform: 'none',
                    fontWeight: 700,
                    bgcolor: 'rgba(239, 119, 34, 0.08)',
                    color: '#EF7722',
                    '&:hover': {
                      bgcolor: '#EF7722',
                      color: 'white'
                    }
                  }}
                >
                  Explore
                </Button>
              </Box>
              <Typography variant="body2" sx={{ color: '#475569', lineHeight: 1.6 }}>
                Discover {destination.name}, a perfect mix of luxury and culture.
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Container>
  );
}

export default PopularDestinations;
