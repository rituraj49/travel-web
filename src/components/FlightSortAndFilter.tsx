import { useMemo, useCallback } from 'react';
import SortAndFilter, { type SortOption, type FilterOption } from './SortAndFilter';
import { useTranslation } from 'react-i18next';

// Flight data type based on the structure observed in FlightCard
interface FlightData {
  totalPrice: number;
  currencyCode: string;
  seatsAvailable: number;
  trips: Array<{
    totalFlightDuration: string;
    stops: number;
    legs: Array<{
      carrierName: string;
      departureDateTime: string;
      arrivalDateTime: string;
      departureAirport: string;
      arrivalAirport: string;
    }>;
  }>;
}

interface FlightSortAndFilterProps {
  flights: FlightData[];
  onFilteredFlightsChange: (filteredFlights: FlightData[]) => void;
}

function FlightSortAndFilter({ flights, onFilteredFlightsChange }: FlightSortAndFilterProps) {
  const { t } = useTranslation();

  // Get unique carriers from flights
  const uniqueCarriers = useMemo(() => {
    const carriers = new Set<string>();
    flights.forEach(flight => {
      flight.trips.forEach(trip => {
        trip.legs.forEach(leg => {
          if (leg.carrierName && leg.carrierName.trim()) {
            carriers.add(leg.carrierName.trim());
          }
        });
      });
    });
    return Array.from(carriers).map(carrier => ({ value: carrier, label: carrier }));
  }, [flights]);

  // Get price range from flights
  const priceRange = useMemo(() => {
    if (flights.length === 0) return { min: 0, max: 10000 };
    const prices = flights.map(flight => flight.totalPrice);
    return {
      min: Math.min(...prices),
      max: Math.max(...prices)
    };
  }, [flights]);

  // Define sort options specific to flights
  const sortOptions: SortOption<FlightData>[] = [
    {
      key: 'totalPrice',
      label: t('sortFilter.priceLowHigh'),
      direction: 'asc'
    },
    {
      key: 'totalPrice',
      label: t('sortFilter.priceHighLow'),
      direction: 'desc'
    },
    {
      key: 'seatsAvailable',
      label: t('sortFilter.seatsAvailable'),
      direction: 'desc'
    }
  ];

  // Define filter options specific to flights
  const filterOptions: FilterOption[] = [
    {
      key: 'totalPrice',
      label: t('sortFilter.priceRange'),
      type: 'slider',
      min: priceRange.min,
      max: priceRange.max,
      step: 10
    },
    {
      key: 'carrierName',
      label: t('sortFilter.airlines'),
      type: 'select',
      options: uniqueCarriers
    },
    {
      key: 'departureTime',
      label: t('sortFilter.departureTime'),
      type: 'select',
      options: [
        { value: 'morning', label: t('sortFilter.morning') },
        { value: 'afternoon', label: t('sortFilter.afternoon') },
        { value: 'evening', label: t('sortFilter.evening') },
        { value: 'night', label: t('sortFilter.night') }
      ]
    },
    {
      key: 'seatsAvailable',
      label: t('sortFilter.seatsAvailable'),
      type: 'select',
      options: [
        { value: 1, label: t('sortFilter.seatsPlus1') },
        { value: 5, label: t('sortFilter.seatsPlus5') },
        { value: 10, label: t('sortFilter.seatsPlus10') }
      ]
    }
  ];

  // Custom filter logic for flight-specific filtering
  const customFilterLogic = useCallback((data: FlightData[], filters: Record<string, any>) => {
    let result = [...data];

    // Price range filter
    if (filters.totalPrice && typeof filters.totalPrice === 'object') {
      result = result.filter(flight => {
        const price = flight.totalPrice;
        if (filters.totalPrice.min && price < filters.totalPrice.min) return false;
        if (filters.totalPrice.max && price > filters.totalPrice.max) return false;
        return true;
      });
    }

    // Carrier name filter
    if (filters.carrierName) {
      result = result.filter(flight => {
        return flight.trips.some(trip => 
          trip.legs.some(leg => leg.carrierName === filters.carrierName)
        );
      });
    }

    // Departure time filter
    if (filters.departureTime) {
      result = result.filter(flight => {
        return flight.trips.some(trip => 
          trip.legs.some(leg => {
            const hour = new Date(leg.departureDateTime).getHours();
            let timeOfDay = 'night';
            if (hour >= 6 && hour < 12) timeOfDay = 'morning';
            else if (hour >= 12 && hour < 18) timeOfDay = 'afternoon';
            else if (hour >= 18 && hour < 24) timeOfDay = 'evening';
            return timeOfDay === filters.departureTime;
          })
        );
      });
    }

    // Seats available filter
    if (filters.seatsAvailable !== null && filters.seatsAvailable !== undefined) {
      result = result.filter(flight => flight.seatsAvailable >= filters.seatsAvailable);
    }

    return result;
  }, []); // Empty dependency array since this function doesn't depend on any props or state

  return (
    <SortAndFilter
      data={flights}
      onFilteredDataChange={onFilteredFlightsChange}
      sortOptions={sortOptions}
      filterOptions={filterOptions}
      title={t('sortFilter.title')}
      defaultSort={{
        key: 'totalPrice',
        label: t('sortFilter.priceLowHigh'),
        direction: 'asc'
      }}
      customFilterLogic={customFilterLogic}
    />
  );
}

export default FlightSortAndFilter;
