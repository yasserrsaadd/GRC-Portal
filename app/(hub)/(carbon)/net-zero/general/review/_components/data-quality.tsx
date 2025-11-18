'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Spinner } from '@/components/ui/spinner';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useEmissionsReviewStore } from '@/lib/stores/emissionsReviewStore';
import { formatNumber } from '@/Utils/helpers-functions';
import { ArrowDownIcon, ArrowUpIcon, ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import ActivityData from './activity-data';

function DataQuality() {
  const { dataQualityScore, fetchDataQualityScore } = useEmissionsReviewStore();
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  useEffect(() => {
    fetchDataQualityScore();
  }, [fetchDataQualityScore]);

  // Handle responsive items per page
  useEffect(() => {
    const updateItemsPerPage = () => {
      if (window.innerWidth < 640) {
        setItemsPerPage(1); // Mobile: 1 card
      } else if (window.innerWidth < 1024) {
        setItemsPerPage(2); // Tablet: 2 cards
      } else if (window.innerWidth < 1280) {
        setItemsPerPage(3); // Small desktop: 3 cards
      } else if (window.innerWidth < 1536) {
        setItemsPerPage(4); // Medium desktop: 4 cards
      } else {
        setItemsPerPage(5); // Large desktop: 5 cards
      }
      // Reset to first item when screen size changes
      setCurrentIndex(0);
    };

    updateItemsPerPage();
    window.addEventListener('resize', updateItemsPerPage);
    return () => window.removeEventListener('resize', updateItemsPerPage);
  }, []);

  const dataQualityMetrics = useMemo(() => {
    const data = dataQualityScore;
    return [
      {
        name: 'Final DQI',
        transition:
          data?.last_record_effect?.Final_DQI === 'No Change'
            ? '-'
            : data?.last_record_effect?.Final_DQI > 0
              ? 'up'
              : 'down',
        transitionNum:
          data?.last_record_effect?.Final_DQI !== 0
            ? (data?.last_record_effect?.Final_DQI || 0)?.toFixed(2)
            : data?.last_record_effect?.Final_DQI,
        value: (data?.average_score?.Final_DQI || 0)?.toFixed(3),
        date: 'Wed, Jul 20',
        descriptions:
          'Overall data quality index after adjusting for alignment between AD and EF scores.',
      },
      {
        name: 'Match Score',
        transition:
          data?.last_record_effect?.Match_Score === 'No Change'
            ? '-'
            : data?.last_record_effect?.Match_Score >= 0
              ? 'up'
              : 'down',
        transitionNum:
          data?.last_record_effect?.Match_Score !== 0
            ? data?.last_record_effect?.Match_Score?.toFixed(2)
            : data?.last_record_effect?.Match_Score,
        value: data?.average_score?.Match_Score
          ? data?.average_score?.Match_Score?.toFixed(3)
          : '0',
        date: 'Wed, Jul 20',
        descriptions: 'Reflects the degree of alignment between AD and EF scores across criteria.',
      },
      {
        name: 'Uncertainty',
        transition:
          data?.last_record_effect?.Uncertainty === 'No Change'
            ? '-'
            : data?.last_record_effect?.Uncertainty > 0
              ? 'up'
              : 'down',
        transitionNum:
          data?.last_record_effect?.Uncertainty !== 0
            ? (data?.last_record_effect?.Uncertainty || 0)?.toFixed(2)
            : data?.last_record_effect?.Uncertainty,
        value: data?.average_score?.Uncertainty
          ? data?.average_score?.Uncertainty?.toFixed(3)
          : '0',
        date: 'Wed, Jul 20',
        descriptions:
          'Provides a measure of confidence in the Final DQI, with lower values indicating higher confidence in data quality.',
      },
      {
        name: 'Quality Label',
        transition: data?.last_record_effect?.Quality_Label === 'No Change' ? '-' : 'up',
        transitionNum: null,
        value: data?.average_score?.Quality_Label || 'No Data',
        date: 'Wed, Jul 20',
        descriptions: 'Quality rating based on the Final DQI (e.g., “Very Good,” “Good,” etc.).',
      },
      {
        name: 'Lower Range Size',
        transition:
          data?.last_record_effect?.['Lower Range Size (t CO2e)'] === 'No Change'
            ? '-'
            : data?.last_record_effect?.['Lower Range Size (t CO2e)'] > 0
              ? 'up'
              : 'down',
        transitionNum:
          data?.last_record_effect?.['Lower Range Size (t CO2e)'] !== 0
            ? (data?.last_record_effect?.['Lower Range Size (t CO2e)'] || 0).toFixed(2)
            : data?.last_record_effect?.['Lower Range Size (t CO2e)'],
        value: formatNumber(data?.average_score?.['Lower Range Size (t CO2e)'] || 0),
        date: 'Wed, Jul 20',
        descriptions:
          'Estimated lower bound of emissions, representing a conservative emissions estimate based on data quality.',
      },
      {
        name: 'Upper Range Size',
        transition:
          data?.last_record_effect?.['Upper Range Size (t CO2e)'] === 'No Change'
            ? '-'
            : data?.last_record_effect?.['Upper Range Size (t CO2e)'] > 0
              ? 'up'
              : 'down',
        transitionNum:
          data?.last_record_effect?.['Upper Range Size (t CO2e)'] !== 0
            ? (data?.last_record_effect?.['Upper Range Size (t CO2e)'] || 0).toFixed(2)
            : data?.last_record_effect?.['Upper Range Size (t CO2e)'],
        value: formatNumber(data?.average_score?.['Upper Range Size (t CO2e)'] || 0),
        date: 'Wed, Jul 20',
        descriptions:
          'Estimated upper bound of emissions, representing an optimistic emissions estimate based on data quality.',
      },
      {
        name: 'Lower Uncertainty Range',
        transition:
          data?.last_record_effect?.['Lower Uncertainty Range (t CO2e)'] === 'No Change'
            ? '-'
            : data?.last_record_effect?.['Lower Uncertainty Range (t CO2e)'] > 0
              ? 'up'
              : 'down',
        transitionNum:
          data?.last_record_effect?.['Lower Uncertainty Range (t CO2e)'] !== 0
            ? (data?.last_record_effect?.['Lower Uncertainty Range (t CO2e)'] || 0).toFixed(2)
            : data?.last_record_effect?.['Lower Uncertainty Range (t CO2e)'],
        value: formatNumber(data?.average_score?.['Lower Uncertainty Range (t CO2e)'] || 0),
        date: 'Wed, Jul 20',
        descriptions: 'Lower emissions estimate boundary after adjusting for uncertainty.',
      },
      {
        name: 'Upper Uncertainty Range',
        transition:
          data?.last_record_effect?.['Upper Uncertainty Range (t CO2e)'] === 'No Change'
            ? '-'
            : data?.last_record_effect?.['Upper Uncertainty Range (t CO2e)'] > 0
              ? 'up'
              : 'down',
        transitionNum:
          data?.last_record_effect?.['Upper Uncertainty Range (t CO2e)'] !== 0
            ? (data?.last_record_effect?.['Upper Uncertainty Range (t CO2e)'] || 0).toFixed(2)
            : data?.last_record_effect?.['Upper Uncertainty Range (t CO2e)'],
        value: formatNumber(data?.average_score?.['Upper Uncertainty Range (t CO2e)'] || 0),
        date: 'Wed, Jul 20',
        descriptions: 'Upper emissions estimate boundary after adjusting for uncertainty.',
      },
      {
        name: 'Emissions Based on Higher Quality Data',
        transition:
          data?.last_record_effect?.['Emissions Based on Higher Quality Data (t CO2e)'] ===
          'No Change'
            ? '-'
            : data?.last_record_effect?.['Emissions Based on Higher Quality Data (t CO2e)'] > 0
              ? 'up'
              : 'down',
        transitionNum:
          data?.last_record_effect?.['Emissions Based on Higher Quality Data (t CO2e)'] !== 0
            ? (
                data?.last_record_effect?.['Emissions Based on Higher Quality Data (t CO2e)'] || 0
              ).toFixed(2)
            : data?.last_record_effect?.['Emissions Based on Higher Quality Data (t CO2e)'],
        value: formatNumber(
          data?.average_score?.['Emissions Based on Higher Quality Data (t CO2e)'] || 0,
        ),
        date: 'Wed, Jul 20',
        descriptions:
          'Portion of total emissions based on higher-quality data, taking into account the DQI and completeness.',
      },
      {
        name: 'Emissions Based on Low Quality Data',
        transition:
          data?.last_record_effect?.['Emissions Based on Low Quality Data (t CO2e)'] === 'No Change'
            ? '-'
            : data?.last_record_effect?.['Emissions Based on Low Quality Data (t CO2e)'] > 0
              ? 'up'
              : 'down',
        transitionNum:
          data?.last_record_effect?.['Emissions Based on Low Quality Data (t CO2e)'] !== 0
            ? (
                data?.last_record_effect?.['Emissions Based on Low Quality Data (t CO2e)'] || 0
              ).toFixed(2)
            : data?.last_record_effect?.['Emissions Based on Low Quality Data (t CO2e)'],
        value: formatNumber(
          data?.average_score?.['Emissions Based on Low Quality Data (t CO2e)'] || 0,
        ),
        date: 'Wed, Jul 20',
        descriptions: 'Portion of total emissions attributed to lower-quality data.',
      },
      {
        name: 'Data Health Status',
        transition: data?.last_record_effect?.['DQ Problem?'] === 'No Change' ? '-' : 'up',
        transitionNum: null,
        value: data?.average_score?.['DQ Problem?'] || 'No Data',
        date: 'Wed, Jul 20',
        descriptions:
          'Flag indicating whether data quality meets acceptable thresholds, based on Quality Label.',
      },
    ];
  }, [dataQualityScore]);

  const isLoading = !dataQualityScore;
  const hasData = dataQualityScore?.average_score;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner className="h-8 w-8" />
      </div>
    );
  }

  const totalPages = Math.ceil(dataQualityMetrics.length / itemsPerPage);
  const canGoPrevious = currentIndex > 0;
  const canGoNext = currentIndex < totalPages - 1;

  const visibleMetrics = dataQualityMetrics.slice(
    currentIndex * itemsPerPage,
    (currentIndex + 1) * itemsPerPage,
  );

  const handlePrevious = () => {
    if (canGoPrevious) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (canGoNext) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  return (
    <div className="space-y-5 bg-bg-3">
      <Card className="bg-bg-2 border-none shadow-md">
        <CardContent className="p-5">
          <div className="relative">
            {/* Navigation Buttons */}
            {totalPages > 1 && (
              <>
                <div className="absolute -left-1 sm:-left-2 top-1/2 -translate-y-1/2 z-10">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7 sm:h-8 sm:w-8 rounded-full shadow-md"
                    onClick={handlePrevious}
                    disabled={!canGoPrevious}
                  >
                    <ChevronLeftIcon className="h-3 w-3 sm:h-4 sm:w-4" />
                  </Button>
                </div>

                <div className="absolute -right-1 sm:-right-2 top-1/2 -translate-y-1/2 z-10">
                  <Button
                    variant="outline"
                    size="icon"
                    className="h-7 w-7 sm:h-8 sm:w-8 rounded-full shadow-md"
                    onClick={handleNext}
                    disabled={!canGoNext}
                  >
                    <ChevronRightIcon className="h-3 w-3 sm:h-4 sm:w-4" />
                  </Button>
                </div>
              </>
            )}

            {/* Cards Container */}
            <div className="overflow-hidden px-6 sm:px-8">
              <div className="flex gap-4 transition-transform duration-300 ease-in-out">
                <TooltipProvider>
                  {visibleMetrics.map((item, indx) => (
                    <div
                      key={currentIndex * itemsPerPage + indx}
                      className="flex-1 min-w-0 border-r border-dashed border-border-subtle last:border-r-0 pr-4 last:pr-0"
                    >
                      <div className="space-y-2">
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <h3 className="text-base sm:text-lg lg:text-xl font-semibold cursor-help line-clamp-2">
                              {item.name}
                            </h3>
                          </TooltipTrigger>
                          <TooltipContent className="max-w-[220px] bg-primary text-white relative">
                            <p className="text-sm p-2 rounded">{item.descriptions}</p>
                            <span className="absolute bottom-[-28px] z-20 left-1/2 -translate-x-1/2 block w-0 h-0  border-[20px] border-l-transparent border-b-transparent border-r-transparent border-t-primary">
                            </span>
                          </TooltipContent>
                        </Tooltip>

                        <div className="flex items-center justify-between gap-2 flex-wrap sm:flex-nowrap">
                          <p
                            className={`font-bold text-sm sm:text-base ${
                              item.name === 'Data Health Status' || item.name === 'Quality Label'
                                ? 'text-destructive'
                                : 'text-primary'
                            }`}
                          >
                            {item.value}
                            {item.name !== 'Data Health Status' &&
                              item.name !== 'Quality Label' &&
                              item.name !== 'Final DQI' &&
                              item.name !== 'Match Score' &&
                              item.name !== 'Uncertainty' && (
                                <small className="text-nowrap text-xs sm:text-sm"> (T CO2e)</small>
                              )}
                          </p>

                          {item.transitionNum && item.transitionNum !== '0.00' && (
                            <Badge
                              variant={item.transition === 'up' ? 'default' : 'destructive'}
                              className={`gap-1 min-w-10 text-white sm:min-w-12 text-xs ${item.transition === 'up' ? 'bg-success/80' : 'bg-destructive/80'}`}
                            >
                              {item.transition === 'up' ? (
                                <ArrowUpIcon className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                              ) : (
                                <ArrowDownIcon className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                              )}
                              {item.transitionNum}
                            </Badge>
                          )}
                        </div>

                        <p className="text-xs sm:text-sm text-muted-foreground">{item.date}</p>
                      </div>
                    </div>
                  ))}
                </TooltipProvider>
              </div>
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center gap-2 mt-4">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentIndex ? 'w-8 bg-primary' : 'w-2 bg-primary/30'
                  }`}
                  aria-label={`Go to page ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="my-5">
        <ActivityData AD_Scores={dataQualityScore?.average_score?.AD_Scores} />
      </div>
    </div>
  );
}

export default DataQuality;
