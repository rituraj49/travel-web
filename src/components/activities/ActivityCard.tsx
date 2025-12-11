import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Box,
  Rating,
  Chip,
} from '@mui/material';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import type { Activity } from '../../types/activityTypes';

interface ActivityCardProps {
  activity: Activity;
}

function ActivityCard({ activity }: ActivityCardProps) {
  const stripHtml = (html: string | null): string => {
    if (!html) return 'No description available';
    return html.replace(/<[^>]*>/g, '').substring(0, 150) + '...';
  };

  const handleBookNow = () => {
    window.open(activity.bookingLink, '_blank', 'noopener,noreferrer');
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.3s, box-shadow 0.3s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 6,
        },
      }}
    >
      {/* Image */}
      <CardMedia
        component="img"
        height="200"
        image={activity.pictures?.[0] || '/placeholder-activity.jpg'}
        alt={activity.name}
        sx={{ objectFit: 'cover' }}
      />

      {/* Content */}
      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        {/* Title */}
        <Typography
          gutterBottom
          variant="h6"
          component="h3"
          sx={{
            fontWeight: 600,
            fontSize: '1.1rem',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            minHeight: '3.3em',
          }}
        >
          {activity.name}
        </Typography>

        {/* Rating and Duration */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
          {activity.rating && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Rating value={activity.rating} precision={0.1} size="small" readOnly />
              <Typography variant="body2" color="text.secondary">
                {/* {activity.rating.toFixed(1)} */}
                {activity.rating}
              </Typography>
            </Box>
          )}
          {activity.minimumDuration && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <AccessTimeIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
              <Typography variant="body2" color="text.secondary">
                {activity.minimumDuration}
              </Typography>
            </Box>
          )}
        </Box>

        {/* Description */}
        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 3,
            WebkitBoxOrient: 'vertical',
            mb: 1,
          }}
        >
          {stripHtml(activity.description)}
        </Typography>

        {/* Location */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mb: 1 }}>
          <LocationOnIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
          <Typography variant="caption" color="text.secondary">
            {parseFloat(activity.geoCode.latitude).toFixed(4)},{' '}
            {parseFloat(activity.geoCode.longitude).toFixed(4)}
          </Typography>
        </Box>

        {/* Price Badge */}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1 }}>
          <Chip
            label={`${activity.price.amount} ${activity.price.currencyCode}`}
            color="success"
            sx={{ fontWeight: 600 }}
          />
        </Box>
      </CardContent>

      {/* Actions */}
      <CardActions sx={{ p: 2, pt: 0 }}>
        <Button
          variant="contained"
          fullWidth
          onClick={handleBookNow}
          sx={{ textTransform: 'none', fontWeight: 600 }}
        >
          Book Now
        </Button>
      </CardActions>
    </Card>
  );
}

export default ActivityCard;

