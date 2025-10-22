import { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Typography,
  Paper,
  ToggleButtonGroup,
  ToggleButton,
  IconButton,
  Tooltip,
  Alert,
} from '@mui/material';
import ViewListIcon from '@mui/icons-material/ViewList';
import MapIcon from '@mui/icons-material/Map';
import RefreshIcon from '@mui/icons-material/Refresh';
import MyLocationIcon from '@mui/icons-material/MyLocation';
import type { Activity, ActivityCategory } from '../types/activityTypes';
import { activityService } from '../services/activityService';
import ActivitySearch from '../components/activities/ActivitySearch';
import CategoryFilter from '../components/activities/CategoryFilter';
import ActivityList from '../components/activities/ActivityList';
import ActivityMap from '../components/activities/ActivityMap';
import { useTranslation } from 'react-i18next';

// Default location (Barcelona)
const DEFAULT_LOCATION = {
  latitude: 41.397158,
  longitude: 2.160873,
  name: 'Barcelona, Spain',
};

type ViewMode = 'list' | 'map';

function Activities() {
  const { t } = useTranslation();
  
  // Category definitions (inside component to access t())
  const CATEGORIES: ActivityCategory[] = [
    { id: 'all', name: t('activities.allActivities'), icon: '🎯' },
    { id: 'adventure', name: t('activities.adventure'), icon: '🧗' },
    { id: 'culture', name: t('activities.culture'), icon: '🏛️' },
    { id: 'food', name: t('activities.foodDrink'), icon: '🍴' },
    { id: 'nature', name: t('activities.nature'), icon: '🌳' },
    { id: 'sports', name: t('activities.sports'), icon: '⚽' },
  ];
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [location, setLocation] = useState(DEFAULT_LOCATION);
  const [locationName, setLocationName] = useState(DEFAULT_LOCATION.name);

  // Fetch activities
  const fetchActivities = async (coords: { latitude: number; longitude: number }) => {
    setLoading(true);
    setError(null);
    try {
      const data = await activityService.fetchActivities({
        latitude: coords.latitude,
        longitude: coords.longitude,
        radius: 1,
      });
      setActivities(data);
    } catch (err) {
      setError(t('activities.error'));
      console.error('Error fetching activities:', err);
    } finally {
      setLoading(false);
    }
  };

  // Get current location
  const handleGetCurrentLocation = async () => {
    try {
      setLoading(true);
      const currentLocation = await activityService.getCurrentLocation();
      setLocation({ ...currentLocation, name: t('activities.useMyLocation') });
      setLocationName(t('activities.useMyLocation'));
      await fetchActivities(currentLocation);
    } catch (err) {
      console.error('Error getting current location:', err);
      setError('Could not get your location. Using default location.');
      await fetchActivities(DEFAULT_LOCATION);
    }
  };

  // Handle location search
  const handleLocationSelect = (newLocation: {
    latitude: number;
    longitude: number;
    name: string;
  }) => {
    setLocation(newLocation);
    setLocationName(newLocation.name);
    fetchActivities(newLocation);
  };

  // Handle refresh
  const handleRefresh = () => {
    fetchActivities(location);
  };

  // Initial load
  useEffect(() => {
    handleGetCurrentLocation();
  }, []);

  // Filter activities by category
  const filteredActivities =
    selectedCategory === 'all'
      ? activities
      : activities.filter((activity) => {
          // Enhanced category matching with keywords
          const searchText = `${activity.name} ${activity.description}`.toLowerCase();
          const category = selectedCategory.toLowerCase();
          
          // Category-specific keywords for better matching
          const categoryKeywords: Record<string, string[]> = {
            adventure: ['adventure', 'climbing', 'hiking', 'safari', 'extreme', 'outdoor', 'zip', 'rafting', 'paragliding', 'diving', 'surfing'],
            culture: ['museum', 'art', 'history', 'cathedral', 'temple', 'tour', 'guide', 'heritage', 'cultural', 'historic', 'monument', 'architecture', 'gaudi', 'sagrada'],
            food: ['food', 'restaurant', 'cuisine', 'dining', 'culinary', 'cooking', 'wine', 'tasting', 'tapas', 'dinner', 'lunch', 'breakfast', 'meal', 'drink'],
            nature: ['nature', 'park', 'garden', 'wildlife', 'beach', 'mountain', 'forest', 'lake', 'river', 'scenic', 'landscape'],
            sports: ['sport', 'football', 'soccer', 'basketball', 'tennis', 'golf', 'cycling', 'running', 'gym', 'fitness'],
          };
          
          // Check if any keyword matches
          const keywords = categoryKeywords[category] || [category];
          return keywords.some(keyword => searchText.includes(keyword));
        });

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 600, mb: 1 }}>
          Discover Activities
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Find exciting experiences near {locationName}
        </Typography>
      </Box>

      {/* Search and Controls */}
      <Paper sx={{ p: 3, mb: 3 }}>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            gap: 2,
            alignItems: { xs: 'stretch', md: 'center' },
          }}
        >
          {/* Search */}
          <Box sx={{ flex: 1 }}>
            <ActivitySearch onLocationSelect={handleLocationSelect} />
          </Box>

          {/* Action Buttons */}
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Tooltip title="Use my location">
              <IconButton
                onClick={handleGetCurrentLocation}
                sx={{
                  bgcolor: 'background.paper',
                  '&:hover': { bgcolor: 'action.hover' },
                }}
              >
                <MyLocationIcon />
              </IconButton>
            </Tooltip>
            <Tooltip title="Refresh">
              <IconButton
                onClick={handleRefresh}
                sx={{
                  bgcolor: 'background.paper',
                  '&:hover': { bgcolor: 'action.hover' },
                }}
              >
                <RefreshIcon />
              </IconButton>
            </Tooltip>
            <ToggleButtonGroup
              value={viewMode}
              exclusive
              onChange={(_, newMode) => newMode && setViewMode(newMode)}
              size="small"
            >
              <ToggleButton value="list">
                <ViewListIcon />
              </ToggleButton>
              <ToggleButton value="map">
                <MapIcon />
              </ToggleButton>
            </ToggleButtonGroup>
          </Box>
        </Box>
      </Paper>

      {/* Category Filter */}
      <Box sx={{ mb: 3 }}>
        <CategoryFilter
          categories={CATEGORIES}
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
        />
      </Box>

      {/* Error Message */}
      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Content - List or Map View */}
      {viewMode === 'list' ? (
        <ActivityList activities={filteredActivities} loading={loading} />
      ) : (
        <ActivityMap activities={filteredActivities} userLocation={location} />
      )}
    </Container>
  );
}

export default Activities;

