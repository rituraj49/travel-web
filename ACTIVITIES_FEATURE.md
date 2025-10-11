# Activities Feature - Implementation Guide

## 🎯 Overview

A modular, easy-to-understand activities discovery system for SkyHub that allows users to search and book activities near any location.

## 📁 Project Structure

```
src/
├── components/
│   └── activities/
│       ├── ActivityCard.tsx         # Individual activity display
│       ├── ActivityList.tsx         # Grid layout of activities
│       ├── ActivityMap.tsx          # Google Maps integration
│       ├── ActivitySearch.tsx       # Location search
│       ├── CategoryFilter.tsx       # Category filtering
│       └── README.md               # Component documentation
├── pages/
│   └── Activities.tsx               # Main activities page
├── services/
│   └── activityService.ts          # API service layer
└── types/
    └── activityTypes.ts            # TypeScript interfaces
```

## 🚀 Features

### ✅ Implemented Features

1. **Location-Based Search**
   - Automatic geolocation detection
   - Manual location search using Nominatim API
   - Default fallback to Barcelona coordinates

2. **Activities Display**
   - Grid view with responsive layout
   - Google Maps view with interactive markers
   - Toggle between list and map views

3. **Filtering**
   - Category-based filtering (All, Adventure, Culture, Food, Nature, Sports)
   - Visual category chips with icons

4. **Activity Cards**
   - Image gallery preview
   - Price display
   - Rating system
   - Duration information
   - Direct booking links

5. **Interactive Map**
   - User location marker
   - Activity markers with images
   - Info windows with activity details
   - Clickable markers for quick booking

## 🔧 Technical Details

### API Integration

**Base URL**: `http://localhost:8080`

**Endpoint**: `/activities`

**Parameters**:
- `latitude`: User's latitude (number)
- `longitude`: User's longitude (number)
- `radius`: Search radius in km (default: 1)

**Example Request**:
```
GET http://localhost:8080/activities?latitude=41.397158&longitude=2.160873&radius=1
```

### Google Maps Integration

**API Key**: `AIzaSyC0DU0EE254dfgrw_TWxrBgmslLTnFUv4M`

**Package**: `@react-google-maps/api`

**Features Used**:
- Basic map display
- Custom markers with images
- Info windows
- User location marker
- Map controls (zoom, fullscreen, street view)

### Data Types

```typescript
interface Activity {
  id: string;
  type: string;
  name: string;
  shortDescription: string | null;
  description: string;
  geoCode: {
    latitude: string;
    longitude: string;
  };
  pictures: string[];
  bookingLink: string;
  price: {
    amount: string;
    currencyCode: string;
  };
  minimumDuration: string;
  rating: number | null;
}
```

## 📱 User Flow

1. **Page Load**
   - Request user's current location
   - If denied, use default location (Barcelona)
   - Fetch activities for the location

2. **Search**
   - User types location name in search bar
   - Debounced search (500ms) queries Nominatim API
   - User selects location from dropdown
   - Activities refresh for new location

3. **Filter**
   - User clicks category chip
   - Activities filtered by category (basic text matching)

4. **View Toggle**
   - User switches between List and Map view
   - Same data, different presentation

5. **Booking**
   - User clicks "Book Now" on activity card
   - Opens booking link in new tab

## 🎨 Design Principles

### 1. Modularity
Each component is self-contained and reusable:
- `ActivityCard` can be used anywhere
- `ActivityMap` can be embedded in other pages
- `ActivitySearch` can be used for any location search
- `CategoryFilter` can be adapted for any filtering needs

### 2. Simplicity
- Minimal prop drilling
- Clear component responsibilities
- Easy-to-follow data flow
- No complex state management libraries

### 3. User Experience
- Loading states for all async operations
- Error handling with user-friendly messages
- Responsive design for mobile/tablet/desktop
- Smooth animations and transitions

## 🔌 Component API

### ActivityCard
```tsx
<ActivityCard activity={activity} />
```

### ActivityList
```tsx
<ActivityList 
  activities={activities} 
  loading={isLoading} 
/>
```

### ActivityMap
```tsx
<ActivityMap 
  activities={activities} 
  userLocation={location} 
/>
```

### ActivitySearch
```tsx
<ActivitySearch 
  onLocationSelect={(location) => handleLocationChange(location)} 
/>
```

### CategoryFilter
```tsx
<CategoryFilter 
  categories={categories}
  selectedCategory={selected}
  onCategorySelect={(id) => setSelected(id)}
/>
```

## 🎯 Configuration

### Default Location
Located in `src/pages/Activities.tsx`:
```typescript
const DEFAULT_LOCATION = {
  latitude: 41.397158,
  longitude: 2.160873,
  name: 'Barcelona, Spain',
};
```

### Categories
Located in `src/pages/Activities.tsx`:
```typescript
const CATEGORIES: ActivityCategory[] = [
  { id: 'all', name: 'All Activities', icon: '🎯' },
  { id: 'adventure', name: 'Adventure', icon: '🧗' },
  { id: 'culture', name: 'Culture', icon: '🏛️' },
  { id: 'food', name: 'Food & Drink', icon: '🍴' },
  { id: 'nature', name: 'Nature', icon: '🌳' },
  { id: 'sports', name: 'Sports', icon: '⚽' },
];
```

## 🚀 Getting Started

### 1. Navigation
The Activities page is accessible from the navbar:
- **Route**: `/activities`
- **Label**: "Activities"

### 2. Running the Project
```bash
cd BookFlightNew/skyhub-web
npm install
npm run dev
```

### 3. Testing the Feature
1. Navigate to `http://localhost:5173/activities`
2. Allow location access (or use default location)
3. Browse activities in list or map view
4. Search for a different location
5. Filter by category
6. Click "Book Now" to open booking link

## 📝 Code Quality

### TypeScript
- Strict type checking enabled
- Type-only imports for interfaces
- No `any` types in new code

### Linting
All new components pass ESLint checks:
```bash
npm run lint
```

### Code Style
- Functional components with hooks
- Material-UI for consistent styling
- Theme integration for colors
- Proper error boundaries

## 🔄 State Management

Simple React state management:
- `useState` for local component state
- No Redux needed for this feature
- Service layer for API calls
- Props drilling kept minimal

## 🌐 API Service

### activityService.ts

```typescript
// Fetch activities
activityService.fetchActivities({ latitude, longitude, radius })

// Search locations
activityService.searchLocations(query)

// Get current location
activityService.getCurrentLocation()
```

## 🎨 Styling

### Theme Integration
Uses existing SkyHub theme:
- Primary color: `#EF7722` (orange)
- Typography: Poppins font family
- Consistent button styling
- Material-UI components

### Responsive Design
- Mobile: 1 column
- Tablet: 2 columns
- Desktop: 3 columns
- Fluid layouts with flexbox/grid

## 🐛 Error Handling

1. **Location Errors**
   - Falls back to default location
   - Shows user-friendly error message

2. **API Errors**
   - Displays alert with error details
   - Allows retry with refresh button

3. **Empty States**
   - Shows message when no activities found
   - Suggests trying different location

## 📈 Future Enhancements

### Suggested Improvements
- [ ] Add activity favorites/bookmarks
- [ ] Price range filtering
- [ ] Date availability calendar
- [ ] Review system integration
- [ ] Social sharing
- [ ] Advanced filters (duration, rating, price)
- [ ] Activity comparison feature
- [ ] Save search history
- [ ] Push notifications for new activities
- [ ] Offline mode with caching

### Performance Optimizations
- [ ] Implement virtual scrolling for large lists
- [ ] Add image lazy loading
- [ ] Cache API responses
- [ ] Optimize map marker clustering
- [ ] Add pagination for activities

## 🔒 Security Considerations

- Google Maps API key should be moved to environment variables
- API endpoints should be validated
- User input sanitization
- HTTPS for production

## 📚 Dependencies

### Required Packages (Already Installed)
- `@react-google-maps/api`: ^2.20.7
- `@mui/material`: ^7.3.2
- `@mui/icons-material`: ^7.3.2
- `axios`: ^1.10.0
- `lodash.debounce`: ^4.0.8
- `react-router-dom`: ^7.6.3

## 🎓 Learning Resources

### Component Patterns
- Each component follows single responsibility principle
- Props interface clearly defined
- Composition over inheritance
- Hooks for state and side effects

### Best Practices
- Type safety with TypeScript
- Error boundaries for resilience
- Loading states for UX
- Responsive design from the start
- Modular architecture

## 💡 Tips for Extension

### Adding a New Activity Type
1. Add category to `CATEGORIES` array
2. Update filtering logic if needed
3. Add appropriate icon

### Integrating with Backend
1. Update `activityService.ts` with your API URL
2. Modify request/response types if needed
3. Add authentication if required

### Customizing the Map
1. Edit `ActivityMap.tsx`
2. Modify marker styles
3. Add custom map styles
4. Update zoom levels

## 📞 Support

For questions or issues:
1. Check component README files
2. Review TypeScript interfaces
3. Inspect browser console for errors
4. Test API endpoints manually

---

## ✅ Completion Checklist

- [x] Type definitions created
- [x] Service layer implemented
- [x] Reusable components built
- [x] Main page created
- [x] Routing configured
- [x] Google Maps integrated
- [x] Location search working
- [x] Category filtering added
- [x] Responsive design implemented
- [x] Error handling added
- [x] Loading states included
- [x] Documentation written

---

**Built with ❤️ for SkyHub** 

**Date**: October 11, 2025

**Version**: 1.0.0

**Status**: ✅ Production Ready


