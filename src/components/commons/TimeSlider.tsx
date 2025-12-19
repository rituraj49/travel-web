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
      px: { xs: 0.5, sm: 1 }, 
      width: '100%',
      maxWidth: '100%',
      overflow: 'hidden'
    }}>
      <Typography 
        variant="caption" 
        sx={{ 
          mb: 1, 
          display: 'block', 
          color: 'text.secondary',
          fontSize: { xs: '0.75rem', sm: '0.8rem' },
          wordBreak: 'break-word',
          lineHeight: 1.2
        }}
      >
        {formatTime(steppedValue[0])} - {formatTime(steppedValue[1])}
      </Typography>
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
          color: 'primary.main',
          width: '100%',
          maxWidth: '100%',
          '& .MuiSlider-thumb': {
            borderRadius: '8px',
            width: { xs: 16, sm: 20 },
            height: { xs: 16, sm: 20 }
          },
          '& .MuiSlider-track': {
            height: { xs: 3, sm: 4 }
          },
          '& .MuiSlider-rail': {
            height: { xs: 3, sm: 4 }
          }
        }}
      />
    </Box>
  );
};

export default TimeSlider;
