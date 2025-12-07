import React, { useMemo } from 'react'
import SortAndFilter, { type FilterOption, type SortOption } from '../SortAndFilter';
import { useTranslation } from 'react-i18next';
import type { Hotel } from '../../types/hotelTypes';

function HotelSortAndFilter({ hotels }: { hotels: any[] }) {
  const { t } = useTranslation();

  const priceRange = useMemo(() => {
    if (hotels.length === 0) return { min: 0, max: 10000 };
    const prices = hotels.map(hotel => parseFloat(hotel.offers[0].price.total));
    return {
      min: Math.min(...prices),
      max: Math.max(...prices)
    };
  }, [hotels])

  const sortOptions: SortOption<Hotel>[] = [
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

  return (
    <SortAndFilter
      data={hotels}
      onFilteredDataChange={(filteredData) => {
        console.log("Filtered Data:", filteredData);
      }}
      sortOptions={sortOptions}
      filterOptions={filterOptions}
      title={t('sortFilter.title')}
    // defaultSort={{
    //     key: 'publishedFare',
    //     label: t('sortFilter.priceLowHigh'),
    //     direction: 'asc'
    // }}
    // customFilterLogic={customFilterLogic}
    />
  )
}

export default HotelSortAndFilter