# Activities Feature

A modular, easy-to-understand activities discovery system for SkyHub.

## 📁 Structure

```
activities/
├── ActivityCard.tsx       # Individual activity card display
├── ActivityList.tsx       # Grid of activity cards
├── ActivityMap.tsx        # Google Maps integration
├── ActivitySearch.tsx     # Location search component
└── CategoryFilter.tsx     # Category filter chips
```

## 🧩 Components

### ActivityCard
- **Purpose**: Display a single activity with image, description, price, and booking link
- **Props**: `activity` (Activity object)
- **Features**: 
  - Hover animations
  - Material-UI Card with responsive design
  - Rating display
  - Duration and location info
  - Direct booking link

### ActivityList
- **Purpose**: Render grid of activity cards or loading/empty states
- **Props**: `activities` (array), `loading` (boolean)
- **Features**:
  - Responsive grid layout (1/2/3 columns)
  - Loading spinner
  - Empty state message

### ActivityMap
- **Purpose**: Display activities on Google Maps
- **Props**: `activities` (array), `userLocation` (coordinates)
- **Features**:
  - User location marker
  - Activity markers with images
  - Info windows on click
  - Custom map controls

### ActivitySearch
- **Purpose**: Search and select locations
- **Props**: `onLocationSelect` (callback function)
- **Features**:
  - Debounced search (500ms)
  - Nominatim API integration
  - Dropdown results
  - Location icon indicators

### CategoryFilter
- **Purpose**: Filter activities by category
- **Props**: `categories` (array), `selectedCategory` (string), `onCategorySelect` (callback)
- **Features**:
  - Icon-based categories
  - Active state highlighting
  - Responsive chip layout

## 🔌 API Integration

### Service: `activityService.ts`

```typescript
// Fetch activities by coordinates
fetchActivities({ latitude, longitude, radius })

// Search locations
searchLocations(query)

// Get current location
getCurrentLocation()
```

## 🗺️ Google Maps

**API Key**: `AIzaSyC0DU0EE254dfgrw_TWxrBgmslLTnFUv4M`

**Package**: `@react-google-maps/api`

## 📊 Data Flow

1. **Page Load**: Get user's current location or use default (Barcelona)
2. **Fetch Activities**: Call API with coordinates and radius
3. **Display**: Show in list or map view
4. **Search**: User can search for different locations
5. **Filter**: User can filter by category
6. **Book**: Click "Book Now" to open booking link

## 🎨 Design Principles

### Simple & Clear
- Each component has a single responsibility
- Minimal prop drilling
- Self-contained logic

### Modular
- Components can be reused independently
- Easy to extend with new features
- No tight coupling

### User-Friendly
- Loading states for better UX
- Error handling with fallbacks
- Responsive design for all devices

## 🔧 Usage Example

```tsx
import Activities from './pages/Activities';

// In your router
<Route path="/activities" element={<Activities />} />
```

## 🚀 Future Enhancements

- [ ] Add favorites/bookmarks
- [ ] Price range filtering
- [ ] Date availability
- [ ] Reviews and ratings
- [ ] Share activities
- [ ] Advanced search filters
- [ ] Activity comparison

## 📝 Notes

- Default location: Barcelona (41.397158, 2.160873)
- Radius: 1 km
- Category matching: Based on name/description keywords
- All coordinates use latitude/longitude format


