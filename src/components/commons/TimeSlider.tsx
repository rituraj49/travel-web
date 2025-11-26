import React from 'react';
import { Box, Typography, Slider } from '@mui/material';

interface TimeSliderProps {
  value: [number, number];
  onChange: (value: [number, number]) => void;
  label: string;
  min?: number;
  max?: number;
  step?: number;
}

const TimeSlider: React.FC<TimeSliderProps> = ({
  value,
  onChange,
  label,
  min = 0,
  max = 24,
  step = 1
}) => {
  const formatTime = (hour: number): string => {
    if (isNaN(hour) || !isFinite(hour)) return '12:00 AM';
    const hours = Math.floor(hour);
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHour = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
    return `${displayHour}:00 ${period}`;
  };

  // Ensure value is within bounds and properly stepped
  const currentValue = value && Array.isArray(value) && value.length === 2 ? value : [min, max];
  const steppedValue: [number, number] = [
    Math.max(min, Math.min(max, Math.round(currentValue[0] || min))),
    Math.max(min, Math.min(max, Math.round(currentValue[1] || max)))
  ];

  return (
    <Box sx={{ 
      px: { xs: 1.5, sm: 2 }, 
      width: '100%',
      maxWidth: '100%',
      overflow: 'visible',
      mb: 0.5,
      mx: { xs: -0.5, sm: -1 },
      position: 'relative'
    }}>
      <Typography 
        variant="caption" 
        sx={{ 
          mb: 1.5, 
          display: 'block', 
          color: 'text.primary',
          fontSize: { xs: '0.75rem', sm: '0.8rem' },
          fontWeight: 500,
          wordBreak: 'break-word',
          lineHeight: 1.2,
          px: { xs: 0.5, sm: 1 }
        }}
      >
        {formatTime(steppedValue[0])} - {formatTime(steppedValue[1])}
      </Typography>
      <Box sx={{ 
        width: '100%',
        position: 'relative',
        px: { xs: 0.5, sm: 1 }
      }}>
        <Slider
          value={steppedValue}
          onChange={(_, newValue) => {
            if (Array.isArray(newValue) && newValue.length === 2) {
              const [minVal, maxVal] = newValue;
              const steppedMin = Math.max(min, Math.min(max, Math.round(minVal || min)));
              const steppedMax = Math.max(min, Math.min(max, Math.round(maxVal || max)));
              onChange([steppedMin, steppedMax]);
            }
          }}
          valueLabelDisplay="auto"
          valueLabelFormat={formatTime}
          min={min}
          max={max}
          step={step}
          sx={{ 
            color: 'secondary.main',
            width: '100%',
            maxWidth: '100%',
            height: 6,
            padding: '12px 0',
            '& .MuiSlider-thumb': {
              borderRadius: '50%',
              width: { xs: 18, sm: 20 },
              height: { xs: 18, sm: 20 },
              backgroundColor: 'white',
              border: '2px solid',
              borderColor: 'secondary.main',
              boxShadow: '0 2px 4px rgba(0,0,0,0.15)',
              transition: 'all 0.2s ease-in-out',
              '&:hover': {
                boxShadow: '0 4px 8px rgba(0,0,0,0.25)',
                transform: 'scale(1.15)',
              },
              '&:focus': {
                boxShadow: '0 4px 8px rgba(0,0,0,0.25)',
              },
              '&.Mui-active': {
                boxShadow: '0 4px 12px rgba(239, 119, 34, 0.4)',
                transform: 'scale(1.2)',
              }
            },
            '& .MuiSlider-track': {
              height: 6,
              borderRadius: '3px',
              border: 'none',
              backgroundColor: 'secondary.main',
              opacity: 1
            },
            '& .MuiSlider-rail': {
              height: 6,
              borderRadius: '3px',
              backgroundColor: 'grey.300',
              opacity: 1
            },
            '& .MuiSlider-valueLabel': {
              backgroundColor: 'grey.800',
              color: 'white',
              borderRadius: '6px',
              padding: '4px 8px',
              fontSize: '0.75rem',
              fontWeight: 500,
              '&:before': {
                display: 'none'
              }
            }
          }}
        />
      </Box>
    </Box>
  );
};

export default TimeSlider;
