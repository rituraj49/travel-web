import React, { useState, useMemo, useEffect } from 'react';
import {
  Box,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Autocomplete,
  Chip,
  TextField,
  Divider,
  Button,
  ToggleButton,
  ToggleButtonGroup,
} from '@mui/material';
import TuneIcon from '@mui/icons-material/Tune';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import NightsStayIcon from '@mui/icons-material/NightsStay';
import LightModeIcon from '@mui/icons-material/LightMode';
import WbTwilightIcon from '@mui/icons-material/WbTwilight';
import { getNestedValue } from '../utils/commons';
import TimeSlider from './commons/TimeSlider';

// Generic types for maximum reusability
export interface SortOption<T = any> {
  key: keyof T;
  label: string;
  direction: 'asc' | 'desc';
}

export interface FilterOption {
  key: string; // Changed from keyof T to string for custom filter keys
  label: string;
  type: 'select' | 'slider' | 'timeSlider' | 'multiSelect';
  options?: Array<{ value: any; label: string }>;
  min?: number;
  max?: number;
  step?: number;
}

export interface SortAndFilterProps<T = any> {
  data: T[];
  onFilteredDataChange: (filteredData: T[]) => void;
  sortOptions: SortOption<T>[];
  filterOptions: FilterOption[];
  title?: string;
  defaultSort?: SortOption<T>;
  customFilterLogic?: (data: T[], filters: Record<string, any>) => T[];
}

const departureTimeOptions = [
  { value: 'morning', label: 'Morning', icon: <WbSunnyIcon sx={{ fontSize: 14 }} />, sub: '6am–12pm' },
  { value: 'afternoon', label: 'Afternoon', icon: <LightModeIcon sx={{ fontSize: 14 }} />, sub: '12pm–6pm' },
  { value: 'evening', label: 'Evening', icon: <WbTwilightIcon sx={{ fontSize: 14 }} />, sub: '6pm–12am' },
  { value: 'night', label: 'Night', icon: <NightsStayIcon sx={{ fontSize: 14 }} />, sub: '12am–6am' },
];

function SortAndFilter<T = any>({
  data,
  onFilteredDataChange,
  sortOptions,
  filterOptions,
  title = "Sort & Filter",
  defaultSort,
  customFilterLogic
}: SortAndFilterProps<T>) {
  const [sortBy, setSortBy] = useState<SortOption<T> | null>(defaultSort || null);
  const [filters, setFilters] = useState<Record<string, any>>({});

  // Apply sorting and filtering
  const filteredAndSortedData = useMemo(() => {
    let result = [...data];

    // Apply custom filter logic if provided, otherwise use default logic
    if (customFilterLogic) {
      result = customFilterLogic(result, filters);
    } else {
      // Default filter logic
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== null && value !== undefined && value !== '') {
          result = result.filter((item) => {
            const itemValue = item[key as keyof T];

            if (Array.isArray(value)) {
              return value.includes(itemValue);
            }

            if (typeof value === 'object' && value.min !== undefined && value.max !== undefined) {
              return itemValue >= value.min && itemValue <= value.max;
            }

            return itemValue === value;
          });
        }
      });
    }

    // Apply sorting
    if (sortBy) {
      result.sort((a, b) => {
        let aValue: any = getNestedValue(a, sortBy.key);
        let bValue: any = getNestedValue(b, sortBy.key);

        // Convert to numbers if they appear to be numeric strings
        const aNum = typeof aValue === 'string' && !isNaN(parseFloat(aValue)) ? parseFloat(aValue) : aValue;
        const bNum = typeof bValue === 'string' && !isNaN(parseFloat(bValue)) ? parseFloat(bValue) : bValue;

        // Handle null/undefined values
        if (aNum == null && bNum == null) return 0;
        if (aNum == null) return 1;
        if (bNum == null) return -1;

        if (aValue < bValue) return sortBy.direction === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortBy.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [data, filters, sortBy, customFilterLogic]);

  // Update parent component when data changes
  useEffect(() => {
    onFilteredDataChange(filteredAndSortedData);
  }, [filteredAndSortedData]);

  const handleSortChange = (sortOption: SortOption<T>) => {
    setSortBy(sortOption);
  };

  const handleFilterChange = (key: string, value: any) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleReset = () => {
    setFilters({});
    setSortBy(defaultSort || null);
  };

  const renderFilterControl = (filter: FilterOption) => {
    const currentValue = filters[filter.key];

    // Special rendering for departureTime — icon toggle buttons
    if (filter.key === 'departureTime') {
      return (
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0.75 }}>
          {departureTimeOptions.map((opt) => {
            const isActive = currentValue === opt.value;
            return (
              <Box
                key={opt.value}
                onClick={() => handleFilterChange(filter.key, isActive ? '' : opt.value)}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 0.25,
                  py: 0.85,
                  px: 0.5,
                  borderRadius: '10px',
                  cursor: 'pointer',
                  border: isActive ? '1.5px solid #EF7722' : '1.5px solid #E8E8E8',
                  bgcolor: isActive ? '#FFF5EE' : '#FAFAFA',
                  color: isActive ? '#EF7722' : '#888',
                  transition: 'all 0.18s ease',
                  '&:hover': {
                    borderColor: '#EF7722',
                    bgcolor: '#FFF5EE',
                    color: '#EF7722',
                  },
                }}
              >
                <Box sx={{ color: 'inherit', lineHeight: 1, display: 'flex' }}>{opt.icon}</Box>
                <Typography sx={{ fontSize: '0.67rem', fontWeight: isActive ? 700 : 600, color: 'inherit', lineHeight: 1.1 }}>
                  {opt.label}
                </Typography>
                <Typography sx={{ fontSize: '0.58rem', color: isActive ? '#EF7722' : '#BBBBBB', fontWeight: 500, lineHeight: 1 }}>
                  {opt.sub}
                </Typography>
              </Box>
            );
          })}
        </Box>
      );
    }

    switch (filter.type) {
      case 'select':
        return (
          <FormControl size="small" fullWidth>
            <InputLabel>{filter.label}</InputLabel>
            <Select
              value={currentValue || ''}
              label={filter.label}
              onChange={(e) => handleFilterChange(filter.key, e.target.value)}
              sx={{
                borderRadius: '10px',
                fontSize: '0.82rem',
              }}
            >
              <MenuItem value="">
                <em>All</em>
              </MenuItem>
              {filter.options?.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                  {option.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        );

      case 'slider':
        return (
          <Box sx={{ px: 0.5 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.75 }}>
              <Typography
                variant="caption"
                sx={{
                  color: '#EF7722',
                  fontWeight: 700,
                  fontSize: '0.72rem',
                  bgcolor: '#FFF5EE',
                  px: 1, py: 0.25,
                  borderRadius: '6px',
                }}
              >
                {(currentValue?.min || filter.min)?.toLocaleString()}
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: '#EF7722',
                  fontWeight: 700,
                  fontSize: '0.72rem',
                  bgcolor: '#FFF5EE',
                  px: 1, py: 0.25,
                  borderRadius: '6px',
                }}
              >
                {(currentValue?.max || filter.max)?.toLocaleString()}
              </Typography>
            </Box>
            <Slider
              value={[currentValue?.min || filter.min || 0, currentValue?.max || filter.max || 1000]}
              onChange={(_, newValue) => {
                const [min, max] = newValue as number[];
                handleFilterChange(filter.key, { min, max });
              }}
              valueLabelDisplay="auto"
              min={filter.min || 0}
              max={filter.max || 1000}
              step={filter.step || 1}
              sx={{
                color: '#EF7722',
                '& .MuiSlider-thumb': {
                  width: 16,
                  height: 16,
                  border: '2px solid #EF7722',
                  bgcolor: '#fff',
                  boxShadow: '0 2px 6px rgba(239,119,34,0.3)',
                  '&:hover': { boxShadow: '0 2px 10px rgba(239,119,34,0.45)' },
                },
                '& .MuiSlider-track': { height: 3 },
                '& .MuiSlider-rail': { height: 3, bgcolor: '#E8E8E8' },
              }}
            />
          </Box>
        );

      case 'timeSlider':
        const timeMin = filter.min || 0;
        const timeMax = filter.max || 24;
        const timeValue: [number, number] = currentValue && typeof currentValue === 'object' &&
          typeof currentValue.min === 'number' && typeof currentValue.max === 'number'
          ? [currentValue.min, currentValue.max]
          : [timeMin, timeMax];

        return (
          <TimeSlider
            value={timeValue}
            onChange={(value) => handleFilterChange(filter.key, { min: value[0], max: value[1] })}
            label={filter.label}
            min={timeMin}
            max={timeMax}
            step={filter.step || 1}
          />
        );

      case 'multiSelect':
        const selectedValues = Array.isArray(currentValue) ? currentValue : [];
        const selectedOptions = selectedValues
          .map(value => filter.options?.find(option => option.value === value))
          .filter((option): option is { value: any; label: string } => option !== undefined);

        return (
          <Autocomplete
            multiple
            size="small"
            options={filter.options || []}
            value={selectedOptions}
            onChange={(_, newValue) => {
              const values = newValue.map(option => option.value);
              handleFilterChange(filter.key, values);
            }}
            getOptionLabel={(option) => option.label}
            isOptionEqualToValue={(option, value) => option.value === value.value}
            renderTags={(value, getTagProps) =>
              value.map((option, index) => (
                <Chip
                  {...getTagProps({ index })}
                  key={option.value}
                  label={option.label}
                  size="small"
                  sx={{
                    fontSize: '0.72rem',
                    height: 22,
                    bgcolor: '#FFF5EE',
                    color: '#EF7722',
                    border: '1px solid #FFCC99',
                    '& .MuiChip-deleteIcon': { fontSize: '0.875rem', color: '#EF7722' }
                  }}
                />
              ))
            }
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder={`Select ${filter.label.toLowerCase()}...`}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '10px',
                    minHeight: '40px',
                    fontSize: '0.82rem',
                  }
                }}
              />
            )}
          />
        );

      default:
        return null;
    }
  };

  return (
    <Box sx={{ p: 2.5, width: '100%', boxSizing: 'border-box' }}>

      {/* Sidebar Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
          <TuneIcon sx={{ fontSize: 18, color: '#EF7722' }} />
          <Typography sx={{ fontWeight: 800, fontSize: '1rem', color: '#1a1a2e' }}>
            {title}
          </Typography>
        </Box>
        <Button
          size="small"
          onClick={handleReset}
          sx={{
            fontSize: '0.72rem',
            color: '#EF7722',
            fontWeight: 600,
            textTransform: 'none',
            px: 1,
            py: 0.25,
            minWidth: 0,
            borderRadius: '6px',
            '&:hover': { bgcolor: '#FFF5EE' },
          }}
        >
          Reset
        </Button>
      </Box>

      {/* Sort Section */}
      <Box
        sx={{
          mb: 2,
          p: 1.75,
          bgcolor: '#FAFAFA',
          borderRadius: '12px',
          border: '1px solid #F0F0F0',
        }}
      >
        <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#AAAAAA', textTransform: 'uppercase', letterSpacing: '0.06em', mb: 1.25 }}>
          Sort By
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
          {sortOptions.map((option) => {
            const key = `${String(option.key)}-${option.direction}`;
            const isActive = sortBy ? `${String(sortBy.key)}-${sortBy.direction}` === key : false;
            return (
              <Box
                key={key}
                onClick={() => handleSortChange(option)}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  px: 1.25,
                  py: 0.75,
                  borderRadius: '9px',
                  cursor: 'pointer',
                  bgcolor: isActive ? '#FFF5EE' : 'transparent',
                  border: isActive ? '1.5px solid #EF7722' : '1.5px solid transparent',
                  transition: 'all 0.15s',
                  '&:hover': { bgcolor: '#FFF5EE', borderColor: '#EF7722' },
                }}
              >
                <Typography sx={{ fontSize: '0.8rem', fontWeight: isActive ? 700 : 500, color: isActive ? '#EF7722' : '#444' }}>
                  {option.label}
                </Typography>
                <Typography sx={{ fontSize: '0.8rem', color: isActive ? '#EF7722' : '#AAAAAA' }}>
                  {option.direction === 'asc' ? '↑' : '↓'}
                </Typography>
              </Box>
            );
          })}
        </Box>
      </Box>

      {/* Filter Sections */}
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        {filterOptions.map((filter) => (
          <Box
            key={filter.key}
            sx={{
              p: 1.75,
              bgcolor: '#FAFAFA',
              borderRadius: '12px',
              border: '1px solid #F0F0F0',
            }}
          >
            <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#AAAAAA', textTransform: 'uppercase', letterSpacing: '0.06em', mb: 1.25 }}>
              {filter.label}
            </Typography>
            {renderFilterControl(filter)}
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default SortAndFilter;
