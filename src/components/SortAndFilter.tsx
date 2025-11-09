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
  TextField,
  Chip
} from '@mui/material';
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
        const aValue = a[sortBy.key];
        const bValue = b[sortBy.key];
        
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

  const renderFilterControl = (filter: FilterOption) => {
    const currentValue = filters[filter.key];

    switch (filter.type) {
      case 'select':
        return (
          <FormControl size="small" fullWidth>
            <InputLabel>{filter.label}</InputLabel>
            <Select
              value={currentValue || ''}
              label={filter.label}
              onChange={(e) => handleFilterChange(filter.key, e.target.value)}
              sx={{ borderRadius: '8px' }}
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
                fontSize: { xs: '0.75rem', sm: '0.8rem' }
              }}
            >
              {currentValue?.min || filter.min} - {currentValue?.max || filter.max}
            </Typography>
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
                color: 'primary.main',
                width: '100%',
                maxWidth: '100%',
                '& .MuiSlider-thumb': {
                  borderRadius: '8px',
                  width: { xs: 8, sm: 10 },
                  height: { xs: 8, sm: 10 }
                },
                '& .MuiSlider-track': {
                  height: { xs: 1.1, sm: 2 }
                },
                '& .MuiSlider-rail': {
                  height: { xs: 2, sm: 2 }
                }
              }}
            />
          </Box>
        );

      case 'timeSlider':
        const timeMin = filter.min || 0;
        const timeMax = filter.max || 24;
        const timeValue = currentValue && typeof currentValue === 'object' && 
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
        const selectedOptions = selectedValues.map(value => 
          filter.options?.find(option => option.value === value)
        ).filter(Boolean);
        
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
                    fontSize: '0.75rem',
                    height: 24,
                    '& .MuiChip-deleteIcon': {
                      fontSize: '0.875rem'
                    }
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
                    borderRadius: '8px',
                    minHeight: '40px'
                  }
                }}
              />
            )}
            sx={{
              '& .MuiAutocomplete-inputRoot': {
                padding: '4px 8px'
              }
            }}
          />
        );

      default:
        return null;
    }
  };

  return (
    <Box sx={{ 
      p: { xs: 1, sm: 2 }, 
      width: '100%', 
      maxWidth: '100%',
      boxSizing: 'border-box',
      overflow: 'visible'
    }}>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600, color: 'text.primary' }}>
        {title}
      </Typography>

      {/* Sort Controls */}
      <Box sx={{ mb: 1.5, width: '100%' }}>
        <FormControl size="small" fullWidth>
          <InputLabel>Sort by</InputLabel>
          <Select
            value={sortBy ? `${String(sortBy.key)}-${sortBy.direction}` : ''}
            label="Sort by"
            onChange={(e) => {
              const [key, direction] = e.target.value.split('-');
              const option = sortOptions.find(opt => String(opt.key) === key && opt.direction === direction);
              if (option) handleSortChange(option);
            }}
            sx={{ borderRadius: '8px' }}
          >
            <MenuItem value="">
              <em>Default</em>
            </MenuItem>
            {sortOptions.map((option) => (
              <MenuItem key={`${String(option.key)}-${option.direction}`} value={`${String(option.key)}-${option.direction}`}>
                {option.label} ({option.direction === 'asc' ? '↑' : '↓'})
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* Filter Controls */}
      <Box sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: { xs: 1, sm: 1.5 }, 
        width: '100%',
        maxWidth: '100%'
      }}>
        {filterOptions.map((filter) => (
          <Box key={filter.key} sx={{ 
            width: '100%', 
            maxWidth: '100%',
            overflow: 'hidden'
          }}>
            <Typography 
              variant="body2" 
              sx={{ 
                mb: 1, 
                fontWeight: 500, 
                color: 'text.primary',
                fontSize: { xs: '0.875rem', sm: '0.9rem' },
                wordBreak: 'break-word'
              }}
            >
              {filter.label}
            </Typography>
            <Box sx={{ width: '100%', maxWidth: '100%' }}>
              {renderFilterControl(filter)}
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

export default SortAndFilter;
