import { useMemo, useCallback } from 'react';
import SortAndFilter, { type SortOption, type FilterOption } from './SortAndFilter';
import { useTranslation } from 'react-i18next';
import type { TBOFlight } from '../types/flightTypes';

interface FlightSortAndFilterProps {
  flights: TBOFlight[];
  onFilteredFlightsChange: (filteredFlights: TBOFlight[]) => void;
}

function FlightSortAndFilter({ flights, onFilteredFlightsChange }: FlightSortAndFilterProps) {
  const { t } = useTranslation();

  // Get unique carriers from flights
  const uniqueCarriers = useMemo(() => {
    const carriers = new Set<string>();
    flights.forEach(flight => {
      flight.flightLegs.forEach(leg => {
        if (leg.carrierName && leg.carrierName.trim()) {
          carriers.add(leg.carrierName.trim());
        }
      });
    });
    return Array.from(carriers).map(carrier => ({ value: carrier, label: carrier }));
  }, [flights]);

  // Get price range from flights
  const priceRange = useMemo(() => {
    if (flights.length === 0) return { min: 0, max: 10000 };
    const prices = flights.map(flight => parseFloat(flight.publishedFare));
    return {
      min: Math.min(...prices),
      max: Math.max(...prices)
    };
  }, [flights]);

  // Define sort options specific to flights
  const sortOptions: SortOption<TBOFlight>[] = [
    {
      key: 'publishedFare',
      label: t('sortFilter.priceLowHigh'),
      direction: 'asc'
    },
    {
      key: 'publishedFare',
      label: t('sortFilter.priceHighLow'),
      direction: 'desc'
    }
  ];

  // Define filter options specific to flights
  const filterOptions: FilterOption[] = [
    {
      key: 'publishedFare',
      label: t('sortFilter.priceRange'),
      type: 'slider',
      min: priceRange.min,
      max: priceRange.max,
      step: 10
    },
    {
      key: 'carrierName',
      label: t('sortFilter.airlines'),
      type: 'multiSelect',
      options: uniqueCarriers
    },
    {
      key: 'departureTime',
      label: t('sortFilter.departureTimeRange'),
      type: 'timeSlider',
      min: 0,
      max: 24,
      step: 1
    },
    {
      key: 'returnTime',
      label: t('sortFilter.returnTimeRange'),
      type: 'timeSlider',
      min: 0,
      max: 24,
      step: 1
    }
  ];

  // Custom filter logic for flight-specific filtering
  const customFilterLogic = useCallback((data: TBOFlight[], filters: Record<string, any>) => {
    let result = [...data];

    // Price range filter
    if (filters.publishedFare && typeof filters.publishedFare === 'object') {
      result = result.filter(flight => {
        const price = parseFloat(flight.publishedFare);
        if (filters.publishedFare.min && price < filters.publishedFare.min) return false;
        if (filters.publishedFare.max && price > filters.publishedFare.max) return false;
        return true;
      });
    }

    // Carrier name filter (multiple selection)
    if (filters.carrierName && Array.isArray(filters.carrierName) && filters.carrierName.length > 0) {
      result = result.filter(flight => {
        return flight.flightLegs.some(leg => 
          filters.carrierName.includes(leg.carrierName)
        );
      });
    }

    // Departure time range filter - only check first leg's departure time
    if (filters.departureTime && typeof filters.departureTime === 'object' && filters.departureTime.min !== undefined && filters.departureTime.max !== undefined) {
      result = result.filter(flight => {
        if (!flight.flightLegs || flight.flightLegs.length === 0) return false;
        // Get the first leg's departure time (actual flight departure)
        const firstLeg = flight.flightLegs[0];
        if (!firstLeg.departureDateTime) return false;
        
        try {
          const departureDate = new Date(firstLeg.departureDateTime);
          if (isNaN(departureDate.getTime())) return false;
          
          // Get local time hours (0-23) and convert to decimal hours
          const hour = departureDate.getHours() + departureDate.getMinutes() / 60;
          
          // Check if hour falls within the selected range
          const isInRange = hour >= filters.departureTime.min && hour <= filters.departureTime.max;
          return isInRange;
        } catch (error) {
          console.error('Error parsing departure time:', error);
          return false;
        }
      });
    }

    // Return time range filter - only check first leg's departure time for return flights
    if (filters.returnTime && typeof filters.returnTime === 'object' && filters.returnTime.min !== undefined && filters.returnTime.max !== undefined) {
      result = result.filter(flight => {
        if (!flight.flightLegs || flight.flightLegs.length === 0) return false;
        // Get the first leg's departure time (actual return flight departure)
        const firstLeg = flight.flightLegs[0];
        if (!firstLeg.departureDateTime) return false;
        
        try {
          const returnDate = new Date(firstLeg.departureDateTime);
          if (isNaN(returnDate.getTime())) return false;
          
          // Get local time hours (0-23) and convert to decimal hours
          const hour = returnDate.getHours() + returnDate.getMinutes() / 60;
          
          // Check if hour falls within the selected range
          const isInRange = hour >= filters.returnTime.min && hour <= filters.returnTime.max;
          return isInRange;
        } catch (error) {
          console.error('Error parsing return time:', error);
          return false;
        }
      });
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
        key: 'publishedFare',
        label: t('sortFilter.priceLowHigh'),
        direction: 'asc'
      }}
      customFilterLogic={customFilterLogic}
    />
  );
}

export default FlightSortAndFilter;
