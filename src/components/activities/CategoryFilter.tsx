import { Box, Chip, Typography } from '@mui/material';
import type { ActivityCategory } from '../../types/activityTypes';

interface CategoryFilterProps {
  categories: ActivityCategory[];
  selectedCategory: string;
  onCategorySelect: (categoryId: string) => void;
}

function CategoryFilter({
  categories,
  selectedCategory,
  onCategorySelect,
}: CategoryFilterProps) {
  return (
    <Box>
      <Typography variant="subtitle1" sx={{ mb: 2, fontWeight: 600 }}>
        Categories
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
        {categories.map((category) => (
          <Chip
            key={category.id}
            label={`${category.icon} ${category.name}`}
            onClick={() => onCategorySelect(category.id)}
            color={selectedCategory === category.id ? 'primary' : 'secondary'}
            variant={selectedCategory === category.id ? 'filled' : 'outlined'}
            sx={{
              fontWeight: selectedCategory === category.id ? 600 : 400,
              transition: 'all 0.2s',
              '&:hover': {
                transform: 'scale(1.05)',
              },
            }}
          />
        ))}
      </Box>
    </Box>
  );
}

export default CategoryFilter;

