import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { AIRecommendationsIcon, LoadingSpinnerIcon, RightIcon } from '@/public/assets/ImageSVG';
import { zodResolver } from '@hookform/resolvers/zod';
import axios from 'axios';
import Cookies from 'js-cookie';
import { useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
// import countries from 'world-countries';
import * as z from 'zod';
import countries from '@/Utils/countries.json';
// import Countries from "../../Measure/Partials/Emissions Breakdown/Partials/Countries/Countries";

const prioritized = [
  'United Kingdom',
  'United Arab Emirates',
  'United States',
  'Saudi Arabia',
  'Qatar',
];

console.log(countries)

// Sort countries: prioritized first, then the rest
const sortedCountries = [
  ...countries.filter((c) => prioritized.includes(c.name.common)),
  ...countries
    .filter((c) => !prioritized.includes(c.name.common))
    .sort((a, b) => a.name.common.localeCompare(b.name.common)),
];

const companySectors = [
  'Energy',
  'Materials',
  'Industrials',
  'Consumer Discretionary',
  'Consumer Staples',
  'Health Care',
  'Financial',
  'Information Technology',
  'Communication Services',
  'Utilities',
  'Real Estate',
] as const;

const estimatedYears = ['Previous Year', 'Current Year', 'Next Year'] as const;

const AIestimationSchema = z.object({
  processor: z.string(),
  resources: z.object({
    company_sector: z.string().min(1, 'Company Sector is required'),
    industry: z.string().min(1, 'Industry is required'),
    number_of_employees: z.string().min(1, 'Number of Employees is required'),
    country: z.string().min(1, 'Country is required'),
    office_space: z.string().min(1, 'Office Space is required'),
    turnover_rate: z.string().min(1, 'Turnover Rate is required'),
    estimated_year: z.string().min(1, 'Estimated Year is required'),
    historical_emissions: z.string().optional(),
  }),
});

type FormData = z.infer<typeof AIestimationSchema>;

interface AIResponse {
  ai_response?: {
    value?: string;
  };
}

function AIestimationForm() {
  const [emissionsEstimation, setEmissionsEstimation] = useState<string>('No');
  const [loading, SetLoading] = useState<boolean>(false);
  const [data, SetData] = useState<AIResponse | null>(null);
  const [showMessage, setShowMessage] = useState<boolean>(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(AIestimationSchema),
    defaultValues: {
      processor: 'carbon_estimation',
      resources: {
        company_sector: '',
        industry: '',
        number_of_employees: '',
        country: '',
        office_space: '',
        turnover_rate: '',
        estimated_year: '',
        historical_emissions: '',
      },
    },
  });

  const onSubmit = async (values: FormData) => {
    SetData(null);
    console.log('Form Values before modification:', values);

    const updatedValues = structuredClone(values);

    if (
      updatedValues.resources.historical_emissions &&
      !String(updatedValues.resources.historical_emissions).includes('TCO2e')
    ) {
      updatedValues.resources.historical_emissions = `${updatedValues.resources.historical_emissions} TCO2e`;
    }
    try {
      SetLoading(true);
      const { data } = await axios.post<AIResponse>(
        'https://gen-ai0-staging.azurewebsites.net/process_request',
        updatedValues,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + Cookies.get('level_user_token'),
          },
        },
      );
      SetLoading(false);
      SetData(data);
      setShowMessage(true);
      setTimeout(() => {
        setShowMessage(false);
      }, 1000);

      console.log('Data from AI Estimation:', data);
    } catch (error) {
      SetLoading(false);
      console.error('Error in onSubmit', error);
    }
  };

  return (
    <>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-2 items-center mt-4 gap-4 dark:bg-[#282828] dark:text-white"
      >
        {/* Company Sector */}
        <div className="space-y-2">
          <Label htmlFor="company_sector">Company Sector</Label>
          <Controller
            name="resources.company_sector"
            control={control}
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value}>
                <SelectTrigger className="w-full h-10 dark:bg-[#2d2d2d] dark:text-white dark:border-gray-700">
                  <SelectValue placeholder="Select sector" />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-[#2d2d2d]">
                  {companySectors.map((sector) => (
                    <SelectItem
                      key={sector}
                      value={sector}
                    >
                      {sector}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.resources?.company_sector && (
            <p className="text-sm text-red-500">{errors.resources.company_sector.message}</p>
          )}
        </div>

        {/* Industry */}
        <div className="space-y-2">
          <Label htmlFor="industry">Industry</Label>
          <Controller
            name="resources.industry"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                className="w-full h-10 dark:bg-[#2d2d2d] dark:text-white dark:border-gray-700"
                placeholder="Enter industry"
              />
            )}
          />
          {errors.resources?.industry && (
            <p className="text-sm text-red-500">{errors.resources.industry.message}</p>
          )}
        </div>

        {/* Number of Employees */}
        <div className="space-y-2">
          <Label htmlFor="number_of_employees">Number of Employees</Label>
          <Controller
            name="resources.number_of_employees"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                type="number"
                className="w-full h-10 dark:bg-[#2d2d2d] dark:text-white dark:border-gray-700"
                placeholder="Enter number"
              />
            )}
          />
          {errors.resources?.number_of_employees && (
            <p className="text-sm text-red-500">{errors.resources.number_of_employees.message}</p>
          )}
        </div>

        {/* Country */}
        <div className="space-y-2">
          <Label htmlFor="country">Country</Label>
          <Controller
            name="resources.country"
            control={control}
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value}>
                <SelectTrigger className="w-full h-10 dark:bg-[#2d2d2d] dark:text-white dark:border-gray-700">
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-[#2d2d2d] max-h-[300px]">
                  {sortedCountries.map((country) => (
                    <SelectItem
                      key={country.cca3}
                      value={country.name.common}
                    >
                      {country.name.common}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.resources?.country && (
            <p className="text-sm text-red-500">{errors.resources.country.message}</p>
          )}
        </div>

        {/* Office Space */}
        <div className="space-y-2">
          <Label htmlFor="office_space">Office Space</Label>
          <Controller
            name="resources.office_space"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                type="number"
                className="w-full h-10 dark:bg-[#2d2d2d] dark:text-white dark:border-gray-700"
                placeholder="Enter office space"
              />
            )}
          />
          {errors.resources?.office_space && (
            <p className="text-sm text-red-500">{errors.resources.office_space.message}</p>
          )}
        </div>

        {/* Turnover Rate */}
        <div className="space-y-2">
          <Label htmlFor="turnover_rate">Turnover Rate</Label>
          <Controller
            name="resources.turnover_rate"
            control={control}
            render={({ field }) => (
              <Input
                {...field}
                type="number"
                className="w-full h-10 dark:bg-[#2d2d2d] dark:text-white dark:border-gray-700"
                placeholder="Enter turnover rate"
              />
            )}
          />
          {errors.resources?.turnover_rate && (
            <p className="text-sm text-red-500">{errors.resources.turnover_rate.message}</p>
          )}
        </div>

        {/* Estimated Year */}
        <div className="space-y-2">
          <Label htmlFor="estimated_year">Estimated Year</Label>
          <Controller
            name="resources.estimated_year"
            control={control}
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value}>
                <SelectTrigger className="w-full h-10 dark:bg-[#2d2d2d] dark:text-white dark:border-gray-700">
                  <SelectValue placeholder="Select year" />
                </SelectTrigger>
                <SelectContent className="bg-white dark:bg-[#2d2d2d]">
                  {estimatedYears.map((year) => (
                    <SelectItem key={year} value={year}>
                      {year}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.resources?.estimated_year && (
            <p className="text-sm text-red-500">{errors.resources.estimated_year.message}</p>
          )}
        </div>

        {/* Use Data for Emissions Estimation */}
        <div className="space-y-2">
          <Label htmlFor="use_data">Want to use our data for emissions estimation?</Label>
          <Select onValueChange={setEmissionsEstimation} value={emissionsEstimation}>
            <SelectTrigger className="w-full h-10 dark:bg-[#2d2d2d] dark:text-white dark:border-gray-700">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-white dark:bg-[#2d2d2d]">
              <SelectItem value="Yes">
                Yes
              </SelectItem>
              <SelectItem value="No">
                No
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Historical Emissions (conditional) */}
        {emissionsEstimation === 'Yes' && (
          <div className="space-y-2">
            <Label htmlFor="historical_emissions">Historical Emissions</Label>
            <Controller
              name="resources.historical_emissions"
              control={control}
              render={({ field }) => (
                <div className="relative">
                  <Input
                    {...field}
                    type="number"
                    className="w-full h-10 dark:bg-[#2d2d2d] dark:text-white dark:border-gray-700 pr-16"
                    placeholder="Enter emissions"
                  />
                  <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500">
                    TCO2e
                  </span>
                </div>
              )}
            />
          </div>
        )}

        {/* Submit Button */}
        <Button
          type="submit"
          className={`bg-gradient-to-r from-[#2C5085] via-[#236D8B] to-[#12B6AD] hover:opacity-90 col-span-2 ${
            emissionsEstimation !== 'Yes' ? 'mt-4' : 'mt-auto'
          }`}
          disabled={loading}
        >
          {loading ? 'Estimating...' : 'Estimate Emissions'}
        </Button>
      </form>

      {!data && !loading && (
        <div className="flex flex-col items-center justify-center mt-4 ">
          <h1 className="flex md:flex-col gap-2 items-center text-lg font-medium font-inter text-gray-600">
            <AIRecommendationsIcon />
            Ready to Calculate
          </h1>
          <p className="text-base font-normal font-inter text-gray-400 max-md:hidden">
            Select your parameters and click Estimate
          </p>
        </div>
      )}
      {!data && loading && (
        <div className="flex flex-col items-center justify-center mt-4">
          <h1 className="flex flex-col items-center text-lg font-medium font-inter text-gray-600 animate-spin">
            <LoadingSpinnerIcon />
          </h1>
          <p className="text-base font-normal font-inter text-gray-600">
            Our AI is doing its magic please wait...
          </p>
        </div>
      )}
      {showMessage ? (
        <div className="flex flex-col items-center justify-center mt-4">
          <h1 className="flex flex-col items-center text-lg font-medium font-inter text-gray-600">
            <RightIcon />
          </h1>
          <p className="text-base font-normal font-inter text-gray-600">Estimation Complete</p>
        </div>
      ) : (
        data && (
          <div className="mt-5">
            <p className="border-b-2  pb-4 text-center text-sm font-medium font-inter text-primary flex flex-col">
              Estimated Emissions For
              <span className="text-gray-500 text-lg font-bold">2025</span>
            </p>
            <p className="pb-4 text-center text-lg font-bold font-inter text-black dark:text-white mt-5">
              {data?.ai_response?.value}
            </p>
          </div>
        )
      )}
    </>
  );
}

export default AIestimationForm;
