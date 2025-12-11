import React, { useEffect, useMemo } from 'react'
import SortAndFilter, { type FilterOption, type SortOption } from '../SortAndFilter';
import { useTranslation } from 'react-i18next';
import type { Hotel } from '../../types/hotelTypes';
import { result } from 'lodash';

function HotelSortAndFilter({ hotels, onFilteredHotelsChange }: { hotels: any[], onFilteredHotelsChange?: (filteredHotels: Hotel[]) => void }) {
  const { t } = useTranslation();

  const priceRange = useMemo(() => {
    if (hotels.length === 0) return { min: 0, max: 10000 };
    const prices = hotels.map(hotel => parseFloat(hotel.offers[0].price.total));
    return {
      min: Math.min(...prices),
      max: Math.max(...prices)
    };
  }, [hotels])

  const sortOptions: any = [
    {
      key: 'offers[0].price.total',
      label: t('sortFilter.priceLowHigh'),
      direction: 'asc'
    },
    {
      key: 'offers[0].price.total',
      label: t('sortFilter.priceHighLow'),
      direction: 'desc'
    }
  ];

  const filterOptions: FilterOption[] = [
    {
      key: 'offers[0].price.total',
      label: t('sortFilter.priceRange'),
      type: 'slider',
      min: priceRange.min,
      max: priceRange.max,
      step: 100
    },
  ];

  const customFilterLogic = useMemo(() => {
    return (hotels: Hotel[], filters: Record<string, any>) => {
      let result = [...hotels];

      if (filters['offers[0].price.total']) {
        const { min, max } = filters['offers[0].price.total'];
        result = result.filter(hotel => {
          const price = parseFloat(hotel.offers[0]?.price?.total.toString());
          return price >= min && price <= max;
        })
      }
      return result;
    }
  }, []);

  return (
    <SortAndFilter
      data={hotels}
      onFilteredDataChange={(filteredData) => {
        onFilteredHotelsChange(filteredData);
      }}
      sortOptions={sortOptions}
      filterOptions={filterOptions}
      title={t('sortFilter.title')}
      // defaultSort={{
      //     key: 'publishedFare',
      //     label: t('sortFilter.priceLowHigh'),
      //     direction: 'asc'
      // }}
      customFilterLogic={customFilterLogic}
    />
  )
}

export default HotelSortAndFilter