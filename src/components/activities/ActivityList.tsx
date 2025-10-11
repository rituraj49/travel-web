import { Box, Typography, CircularProgress } from '@mui/material';
import SentimentDissatisfiedIcon from '@mui/icons-material/SentimentDissatisfied';
import type { Activity } from '../../types/activityTypes';
import ActivityCard from './ActivityCard';

interface ActivityListProps {
  activities: Activity[];
  loading?: boolean;
}

function ActivityList({ activities, loading = false }: ActivityListProps) {
  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '400px',
          gap: 2,
        }}
      >
        <CircularProgress size={60} />
        <Typography variant="h6" color="text.secondary">
          Discovering amazing activities...
        </Typography>
      </Box>
    );
  }

  if (activities.length === 0) {
    return (
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '400px',
          gap: 2,
        }}
      >
        <SentimentDissatisfiedIcon sx={{ fontSize: 80, color: 'text.disabled' }} />
        <Typography variant="h6" color="text.secondary">
          No activities found
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Try searching for a different location
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
        {activities.length} {activities.length === 1 ? 'Activity' : 'Activities'} Found
      </Typography>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(3, 1fr)',
          },
          gap: 3,
        }}
      >
        {activities.map((activity) => (
          <Box key={activity.id}>
            <ActivityCard activity={activity} />
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default ActivityList;

