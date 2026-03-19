import React from "react";
import { Box, Typography, Container, Stack, Button } from "@mui/material";
import { useTranslation } from 'react-i18next';
import { ArrowForwardRounded, FlightTakeoffRounded, AutoAwesomeRounded, LocationOnRounded, StarRounded } from "@mui/icons-material";
import ScrollReveal from "./common/ScrollReveal";
import ParallaxImage from "./common/ParallaxImage";

interface Destination {
  id: number;
  name: string;
  country: string;
  image: string;
  price: string;
  description: string;
  tag?: string;
}

function PopularDestinations() {
  const { t } = useTranslation();

  const destinations: Destination[] = [
    {
      id: 1,
      name: "Paris",
      country: "France",
      image: "https://images.unsplash.com/photo-1526821799652-2dc51675628e?q=75&w=800&auto=format&fit=crop",
      price: "From $299",
      description: "Experience the eternal romance and artistic soul of the City of Light.",
      tag: "Best for Couples"
    },
    {
      id: 2,
      name: "Tokyo",
      country: "Japan",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=75&w=800&fit=crop",
      price: "From $599",
      description: "A neon-lit symphony where ancient tradition meets futuristic innovation.",
      tag: "Tech & Culture"
    },
    {
      id: 3,
      name: "New York",
      country: "USA",
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=75&w=800&fit=crop",
      price: "From $199",
      description: "The heartbeat of the world, offering endless energy and iconic skylines.",
      tag: "Urban Jungle"
    },
    {
      id: 4,
      name: "London",
      country: "UK",
      image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=75&w=800&fit=crop",
      price: "From $399",
      description: "A royal tapestry of history, world-class museums, and cozy charm.",
      tag: "History"
    },
    {
      id: 5,
      name: "Dubai",
      country: "UAE",
      image: "https://images.unsplash.com/photo-1641925728490-94338abf3e8a?q=75&w=800&auto=format&fit=crop",
      price: "From $499",
      description: "A gleaming oasis of luxury, daring architecture, and desert magic.",
      tag: "Luxury"
    },
    {
      id: 6,
      name: "Sydney",
      country: "Australia",
      image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?q=75&w=800&fit=crop",
      price: "From $799",
      description: "Sun-drenched harbors and the ultimate coastal lifestyle awaits.",
      tag: "Summer Vibes"
    }
  ];

  return (
    <Container maxWidth="xl" sx={{ pt: { xs: 4, md: 3 }, pb: { xs: 1, md: 1}, position: 'relative' }}>
      {/* 2026 Ambient Background Accent */}
      <Box sx={{
        position: 'absolute',
        top: '20%',
        left: '-5%',
        width: '400px',
        height: '400px',
        background: 'radial-gradient(circle, rgba(11, 166, 223, 0.05) 0%, transparent 70%)',
        zIndex: -1,
        borderRadius: '50%',
        filter: 'blur(60px)',
        pointerEvents: 'none'
      }} />

      {/* Modern Header Section (Compacted) */}
      <Stack 
        direction={{ xs: "column", md: "row" }} 
        justifyContent="space-between" 
        alignItems={{ xs: "flex-start", md: "flex-end" }}
        spacing={2}
        sx={{ mb: { xs: 3, md: 4 } }}
      >
        <Box>
          {/* <Box sx={{ 
            display: 'inline-flex', alignItems: 'center', gap: 1, px: 2, py: 0.75, 
            borderRadius: '100px', bgcolor: 'rgba(11, 166, 223, 0.05)', mb: 1.5,
            border: '1px solid rgba(11, 166, 223, 0.1)'
          }}> */}
            <Typography
              variant="overline"
              sx={{ 
                fontWeight: 900, 
                letterSpacing: "0.15em", 
                textTransform: "uppercase", 
                fontSize: "20px", 
                lineHeight: 1,
                background: "linear-gradient(135deg, #EF7722 0%, #0BA6DF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                display: "inline-block"
              }}
            >
              {t('destinations.popularTitle', 'CURATED TRAVELS')}
            </Typography>
          {/* </Box> */}
          <Typography
            variant="h2"
            sx={{
              color: "#0f172a",
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
              fontSize: { xs: "2.25rem", md: "3rem" },
            }}
          >
            <Box component="span" sx={{ fontWeight: 300 }}>
              Explore
            </Box>{' '}
            <Box component="span" sx={{ 
              fontWeight: 900, 
              background: 'linear-gradient(135deg, #EF7722 0%, #0BA6DF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              display: 'inline-block'
            }}>
              Destinations.
            </Box>
          </Typography>
        </Box>
        <Button 
          variant="contained" 
          endIcon={<ArrowForwardRounded />}
          sx={{ 
            bgcolor: '#0f172a',
            color: '#fff', 
            borderRadius: '100px',
            px: 3,
            py: 1,
            fontWeight: 700,
            fontSize: '0.85rem',
            textTransform: 'none',
            boxShadow: '0 6px 15px rgba(15, 23, 42, 0.15)',
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': { 
              bgcolor: '#1e293b', 
              transform: 'translateY(-2px)', 
              boxShadow: '0 10px 25px rgba(15, 23, 42, 0.25)' 
            },
          }}
        >
          View All
        </Button>
      </Stack>

      {/* 2026 Asymmetrical Bento Grid (Highly Compact) */}
      <Box sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: '1fr',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(4, 1fr)'
        },
        gridAutoRows: { xs: '200px', sm: '180px', md: '180px' },
        gap: { xs: 2, md: 2 },
        mb: 5
      }}>
        {destinations.map((dest, index) => {
          // Calculate grid spans based on index
          const spans = {
            xs: { col: 'span 1', row: 'span 1' },
            sm: { col: index === 0 ? 'span 2' : 'span 1', row: 'span 1' },
            md: { col: 'span 1', row: 'span 1' }
          };

          if (index === 0) { // Paris: Feature large
            spans.md = { col: 'span 2', row: 'span 2' };
          } else if (index === 1) { // Tokyo: Wide Top
            spans.md = { col: 'span 2', row: 'span 1' };
          } else if (index === 2) { // NY: Standard
            spans.md = { col: 'span 1', row: 'span 1' };
          } else if (index === 3) { // London: Standard
            spans.md = { col: 'span 1', row: 'span 1' };
          } else if (index === 4) { // Dubai: Wide Bottom
            spans.md = { col: 'span 2', row: 'span 1' };
          } else if (index === 5) { // Sydney: Wide Bottom
            spans.md = { col: 'span 2', row: 'span 1' };
          }

          return (
            <ScrollReveal
              key={dest.id}
              animation="fade-in-up"
              stagger={index * 0.1}
              hoverTilt
              sx={{
                gridColumn: { xs: spans.xs.col, sm: spans.sm.col, md: spans.md.col },
                gridRow: { xs: spans.xs.row, sm: spans.sm.row, md: spans.md.row },
                position: 'relative',
                borderRadius: '24px', // Tighter rounding for smaller sizes
                overflow: 'hidden',
                cursor: 'pointer',
                boxShadow: '0 4px 15px rgba(0,0,0,0.04)',
                top: 0,
                transition: 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                '&:hover': {
                  top: '-6px',
                  boxShadow: '0 15px 30px rgba(11, 166, 223, 0.12)',
                  // Removed .dest-bg scale to preserve parallax
                  '& .dest-overlay': {
                    background: 'linear-gradient(to top, rgba(15, 23, 42, 0.95) 0%, rgba(15, 23, 42, 0.1) 100%)',
                  },
                  '& .dest-desc': {
                    maxHeight: '40px',
                    opacity: 1,
                    mt: 1,
                    transform: 'translateY(0)'
                  }
                }
              }}
            >
              <ParallaxImage src={dest.image} speed={0.12} />
              
              <Box
                className="dest-overlay"
                sx={{
                  position: 'absolute',
                  inset: 0,
                  background: 'linear-gradient(to top, rgba(15, 23, 42, 0.8) 0%, rgba(15, 23, 42, 0) 70%)',
                  transition: 'background 0.5s ease',
                }}
              />

              {/* Advanced Glassmorphic Tag */}
              {dest.tag && (
                <Box
                  sx={{
                    position: 'absolute',
                    top: 16,
                    left: 16,
                    bgcolor: 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(12px)',
                    WebkitBackdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    px: 1.5,
                    py: 0.5,
                    borderRadius: '100px',
                    zIndex: 2,
                    boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
                  }}
                >
                  <Typography sx={{ color: '#fff', fontWeight: 800, fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    {dest.tag}
                  </Typography>
                </Box>
              )}

              {/* Dynamic Content Block */}
              <Box
                className="dest-content"
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  p: { xs: 2, md: 2.5 }, // Highly compact padding
                  zIndex: 3,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end',
                  transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              >
                <Stack direction="row" justifyContent="space-between" alignItems="flex-end" spacing={1.5}>
                  <Box sx={{ flex: 1, overflow: 'hidden' }}>
                    <Typography sx={{ 
                      color: 'white', 
                      fontWeight: 900, 
                      fontSize: index === 0 ? { xs: '1.5rem', md: '2rem' } : { xs: '1.25rem', md: '1.5rem' }, 
                      lineHeight: 1.1, 
                      mb: 0.5, 
                      letterSpacing: '-0.02em',
                      textShadow: '0 3px 8px rgba(0,0,0,0.3)',
                      whiteSpace: 'nowrap',
                      textOverflow: 'ellipsis',
                      overflow: 'hidden'
                    }}>
                      {dest.name}
                    </Typography>
                    <Stack direction="row" alignItems="center" spacing={0.5}>
                      <LocationOnRounded sx={{ fontSize: 14, color: '#0BA6DF' }} />
                      <Typography sx={{ color: 'rgba(255,255,255,0.9)', fontWeight: 600, fontSize: '0.85rem', letterSpacing: '0.03em' }}>
                        {dest.country}
                      </Typography>
                      <Box sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: 'rgba(255,255,255,0.4)', mx: 0.5 }} />
                      <StarRounded sx={{ fontSize: 14, color: '#FBBF24' }} />
                      <Typography sx={{ color: 'rgba(255,255,255,0.9)', fontWeight: 700, fontSize: '0.8rem' }}>
                        {(4.9 - (index % 3) * 0.1).toFixed(1)}
                      </Typography>
                    </Stack>
                    
                    <Typography 
                      className="dest-desc"
                      sx={{ 
                        color: 'rgba(255,255,255,0.75)', 
                        fontSize: '0.75rem', 
                        lineHeight: 1.4,
                        maxHeight: 0,
                        opacity: 0,
                        overflow: 'hidden',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                        transform: 'translateY(10px)',
                        mt: 0
                      }}
                    >
                      {dest.description}
                    </Typography>
                  </Box>
                  
                  <Box sx={{ 
                    bgcolor: 'rgba(255, 255, 255, 0.15)', 
                    backdropFilter: 'blur(10px)', 
                    WebkitBackdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.25)', 
                    borderRadius: '16px', 
                    px: 1.5, 
                    py: 0.75, 
                    textAlign: 'right',
                    minWidth: 'fit-content'
                  }}>
                    <Typography sx={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.55rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em', mb: 0.1 }}>
                      Starts at
                    </Typography>
                    <Typography sx={{ color: '#fff', fontWeight: 900, fontSize: '0.9rem', lineHeight: 1 }}>
                      {dest.price.replace('From ', '')}
                    </Typography>
                  </Box>
                </Stack>
              </Box>
            </ScrollReveal>
          );
        })}
      </Box>

      {/* Ultra-Premium Mesh Gradient CTA */}
      <ScrollReveal animation="blur-in" threshold={0.9} sx={{ mb: 4 }}>
        <Box sx={{
          position: 'relative',
          borderRadius: '32px',
          p: { xs: 4, md: 6 },
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 5,
          overflow: 'hidden',
          background: '#040b16',
          boxShadow: '0 30px 60px rgba(0, 0, 0, 0.15)',
          border: '1px solid rgba(255,255,255,0.08)'
        }}>
          {/* Intense Ambient Mesh Gradients */}
          <Box sx={{
            position: 'absolute',
            top: '-30%',
            left: '-10%',
            width: '500px',
            height: '500px',
            background: 'radial-gradient(circle, rgba(239, 119, 34, 0.2) 0%, transparent 70%)',
            filter: 'blur(60px)',
            zIndex: 0,
          }} />
          <Box sx={{
            position: 'absolute',
            bottom: '-30%',
            right: '-10%',
            width: '600px',
            height: '600px',
            background: 'radial-gradient(circle, rgba(11, 166, 223, 0.25) 0%, transparent 70%)',
            filter: 'blur(60px)',
            zIndex: 0,
          }} />
          <Box sx={{
            position: 'absolute',
            top: '20%',
            right: '30%',
            width: '300px',
            height: '300px',
            background: 'radial-gradient(circle, rgba(168, 85, 247, 0.15) 0%, transparent 70%)',
            filter: 'blur(50px)',
            zIndex: 0,
          }} />

          {/* Abstract Glass Geometric Shape overlay */}
          <Box sx={{
            position: 'absolute',
            right: 0,
            top: 0,
            bottom: 0,
            width: '50%',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0) 100%)',
            clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0% 100%)',
            zIndex: 0,
            pointerEvents: 'none'
          }} />

          <Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{ xs: 'center', sm: 'center' }} spacing={4} sx={{ position: 'relative', zIndex: 1, flex: 1, textAlign: { xs: 'center', sm: 'left' } }}>
            {/* Glassmorphic Icon Badge */}
            <Box sx={{ 
              width: 88, height: 88, borderRadius: '28px', 
              background: 'linear-gradient(135deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.02) 100%)', 
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.2), inset 0 0 0 1px rgba(255, 255, 255, 0.1)',
              position: 'relative'
            }}>
              <AutoAwesomeRounded sx={{ fontSize: 40, color: '#f8fafc' }} />
              {/* Sparkle decorative element */}
              <Box sx={{
                  position: 'absolute',
                  top: -6,
                  right: -6,
                  width: 24,
                  height: 24,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #EF7722, #FBBF24)',
                  boxShadow: '0 0 15px rgba(239, 119, 34, 0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: '2px solid #040b16'
              }}>
                <StarRounded sx={{ fontSize: 14, color: '#fff' }} />
              </Box>
            </Box>
            
            <Box>
              <Typography sx={{ 
                fontWeight: 900, 
                color: '#ffffff', 
                fontSize: { xs: '1.75rem', md: '2.5rem' }, 
                letterSpacing: '-0.03em', 
                lineHeight: 1.1,
                mb: 1.5 
              }}>
                Can't decide{' '}
                <Box component="span" sx={{
                  background: 'linear-gradient(to right, #0BA6DF, #a855f7, #EF7722)',
                  backgroundSize: '200% auto',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  display: 'inline-block',
                  animation: 'gradientMove 5s ease infinite',
                  '@keyframes gradientMove': {
                    '0%': { backgroundPosition: '0% 50%' },
                    '50%': { backgroundPosition: '100% 50%' },
                    '100%': { backgroundPosition: '0% 50%' }
                  }
                }}>
                  where to go next?
                </Box>
              </Typography>
              <Typography sx={{ color: '#94a3b8', fontSize: '1.1rem', fontWeight: 500, lineHeight: 1.6, maxWidth: '500px', mx: { xs: 'auto', sm: 0 } }}>
                Let our intelligent AI travel assistant curate a bespoke journey tailored perfectly to your unique style.
              </Typography>
            </Box>
          </Stack>
          
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2.5} sx={{ position: 'relative', zIndex: 1, width: { xs: '100%', md: 'auto' } }}>
            <Button 
              variant="outlined" 
              sx={{ 
                color: '#ffffff', 
                borderRadius: '100px', 
                px: { xs: 4, md: 5 }, 
                py: 1.8,
                fontWeight: 800, 
                fontSize: '1rem', 
                border: '2px solid rgba(255,255,255,0.1)',
                background: 'rgba(255,255,255,0.03)',
                backdropFilter: 'blur(10px)',
                '&:hover': { 
                  background: 'rgba(255,255,255,0.1)', 
                  border: '2px solid rgba(255,255,255,0.2)',
                  transform: 'translateY(-2px)' 
                },
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
            >
              Take Quiz
            </Button>
            <Button 
              variant="contained" 
              sx={{ 
                background: 'linear-gradient(135deg, #0BA6DF 0%, #3b82f6 100%)', 
                color: 'white', 
                borderRadius: '100px', 
                px: { xs: 4, md: 5 }, 
                py: 1.8,
                fontWeight: 800, 
                fontSize: '1rem', 
                boxShadow: '0 10px 30px rgba(11, 166, 223, 0.4)',
                position: 'relative',
                overflow: 'hidden',
                '&::after': {
                  content: '""',
                  position: 'absolute',
                  top: 0, left: '-100%', width: '100%', height: '100%',
                  background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent)',
                  transition: 'all 0.5s ease'
                },
                '&:hover': { 
                  boxShadow: '0 15px 40px rgba(11, 166, 223, 0.6)', 
                  transform: 'translateY(-2px)',
                  '&::after': {
                    left: '100%'
                  }
                },
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
              }}
            >
              Surprise Me
            </Button>
          </Stack>
        </Box>
      </ScrollReveal>
    </Container>
  );
}

export default PopularDestinations;
