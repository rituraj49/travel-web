import { Box, Typography, CircularProgress, useTheme } from '@mui/material';
import {
  GoogleMap,
  Marker,
  InfoWindow,
  OverlayView,
  useJsApiLoader,
} from '@react-google-maps/api';
import { useState } from 'react';
import type { Activity } from '../../types/activityTypes';

interface ActivityMapProps {
  activities: any[];
  userLocation: { latitude: number; longitude: number } | null;
}

const GOOGLE_MAPS_API_KEY = 'AIzaSyC0DU0EE254dfgrw_TWxrBgmslLTnFUv4M';

function ActivityMap({ activities, userLocation }: ActivityMapProps) {
  const theme = useTheme();
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: GOOGLE_MAPS_API_KEY,
  });

  if (!isLoaded) {
    return (
      <Box
        sx={{
          height: '500px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          bgcolor: 'background.paper',
          borderRadius: 2,
        }}
      >
        <Box sx={{ textAlign: 'center' }}>
          <CircularProgress size={60} sx={{ mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            Loading map...
          </Typography>
        </Box>
      </Box>
    );
  }

  const center = userLocation
    ? { lat: userLocation.latitude, lng: userLocation.longitude }
    : { lat: 41.397158, lng: 2.160873 }; // Default to Barcelona

  const stripHtml = (html: string | null): string => {
    if (!html) return 'No description available';
    return html.replace(/<[^>]*>/g, '').substring(0, 80) + '...';
  };

  return (
    <Box sx={{ height: '500px', width: '100%', borderRadius: 2, overflow: 'hidden' }}>
      <GoogleMap
        mapContainerStyle={{ width: '100%', height: '100%' }}
        center={center}
        zoom={13}
        options={{
          mapTypeControl: true,
          streetViewControl: true,
          fullscreenControl: true,
          zoomControl: true,
        }}
      >
        {/* User Location Marker */}
        {userLocation && (
          <Marker
            position={{ lat: userLocation.latitude, lng: userLocation.longitude }}
            label={{ text: 'You', color: 'white', fontWeight: 'bold' }}
            icon={{
              path: google.maps.SymbolPath.CIRCLE,
              scale: 10,
              fillColor: theme.palette.primary.main,
              fillOpacity: 1,
              strokeColor: theme.palette.common.white,
              strokeWeight: 2,
            }}
          />
        )}

        {/* Activity Markers */}
        {activities.map((activity) => {
          const lat = parseFloat(activity.geoCode.latitude);
          const lng = parseFloat(activity.geoCode.longitude);

          if (isNaN(lat) || isNaN(lng)) return null;

          return (
            <OverlayView
              key={activity.id}
              position={{ lat, lng }}
              mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
            >
              <Box
                onClick={() => setSelectedActivity(activity)}
                sx={{
                  cursor: 'pointer',
                  textAlign: 'center',
                  transform: 'translate(-50%, -100%)',
                }}
              >
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                  }}
                >
                  {activity.pictures?.[0] && (
                    <Box
                      component="img"
                      src={activity.pictures[0]}
                      alt={activity.name}
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: 3,
                        borderColor: 'background.default',
                        boxShadow: 2,
                        transition: 'transform 0.2s',
                        '&:hover': {
                          transform: 'scale(1.1)',
                        },
                      }}
                    />
                  )}
                  <Typography
                    variant="caption"
                    sx={{
                      bgcolor: 'background.default',
                      px: 1,
                      py: 0.5,
                      borderRadius: 1,
                      mt: 0.5,
                      fontWeight: 600,
                      boxShadow: 1,
                      whiteSpace: 'nowrap',
                      maxWidth: '120px',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {activity.name.split(' ').slice(0, 3).join(' ')}
                  </Typography>
                </Box>
              </Box>
            </OverlayView>
          );
        })}

        {/* Info Window */}
        {selectedActivity && (
          <InfoWindow
            position={{
              lat: parseFloat(selectedActivity.geoCode.latitude),
              lng: parseFloat(selectedActivity.geoCode.longitude),
            }}
            onCloseClick={() => setSelectedActivity(null)}
          >
            <Box sx={{ maxWidth: 250, p: 1 }}>
              {selectedActivity.pictures?.[0] && (
                <Box
                  component="img"
                  src={selectedActivity.pictures[0]}
                  alt={selectedActivity.name}
                  sx={{
                    width: '100%',
                    height: 120,
                    objectFit: 'cover',
                    borderRadius: 1,
                    mb: 1,
                  }}
                />
              )}
              <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 0.5 }}>
                {selectedActivity.name}
              </Typography>
              {selectedActivity.rating && (
                <Typography variant="caption" color="text.secondary" display="block">
                  ⭐ {selectedActivity.rating.toFixed(1)}
                </Typography>
              )}
              <Typography
                variant="caption"
                color="text.secondary"
                display="block"
                sx={{ mb: 1 }}
              >
                {stripHtml(selectedActivity.description)}
              </Typography>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Typography variant="subtitle2" color="success.main" sx={{ fontWeight: 600 }}>
                  {selectedActivity.price.amount} {selectedActivity.price.currencyCode}
                </Typography>
                <Box
                  component="a"
                  href={selectedActivity.bookingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    bgcolor: 'primary.main',
                    color: 'white',
                    px: 2,
                    py: 0.5,
                    borderRadius: 1,
                    textDecoration: 'none',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    '&:hover': {
                      bgcolor: 'primary.dark',
                    },
                  }}
                >
                  Book
                </Box>
              </Box>
            </Box>
          </InfoWindow>
        )}
      </GoogleMap>
    </Box>
  );
}

export default ActivityMap;

