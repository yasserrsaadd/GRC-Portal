'use client';

import type React from 'react';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { FileUpload } from './FileUpload';

interface CompanyConfigFormProps {
  onSubmit?: (formData: CompanyFormData) => void;
}

export interface CompanyFormData {
  name: string;
  email: string;
  region: string;
  country: string;
  industry: string;
  locations: string;
  employees: string;
  assets: string;
  logo?: File;
  documents?: File[];
}

export function CompanyConfigForm({ onSubmit }: CompanyConfigFormProps) {
  const [formData, setFormData] = useState<CompanyFormData>({
    name: '',
    email: '',
    region: '',
    country: '',
    industry: '',
    locations: '',
    employees: '',
    assets: '',
  });

  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [documents, setDocuments] = useState<File[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLogoUpload = (file: File) => {
    setLogoFile(file);
  };

  const handleDocumentUpload = (file: File) => {
    setDocuments(prev => [...prev, file]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const submitData = {
      ...formData,
      logo: logoFile || undefined,
      documents: documents.length > 0 ? documents : undefined
    };
    onSubmit?.(submitData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Left Column */}
        <div className="space-y-6">
          {/* Company Logo */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">Company Logo</label>
            <FileUpload 
              onFileSelected={handleLogoUpload} 
              accept="image/*"
              placeholder="Click to upload or drag and drop"
              className="h-32"
            />
          </div>

          {/* Company Name */}
          <div>
            <label htmlFor="company-name" className="block text-sm font-medium text-gray-600 mb-2">Company Name<span className="text-red-500">*</span></label>
            <Input
              id="company-name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Enter your company name"
              className="border-gray-300 focus:border-teal-500 focus:ring-teal-500"
              required
            />
          </div>

          {/* Company Email */}
          <div>
            <label htmlFor="company-email" className="block text-sm font-medium text-gray-600 mb-2">Company Email<span className="text-red-500">*</span></label>
            <Input
              id="company-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="impact@levelupesg.co"
              className="border-gray-300 focus:border-teal-500 focus:ring-teal-500"
              required
            />
          </div>

          {/* Region */}
          <div>
            <label htmlFor="region" className="block text-sm font-medium text-gray-600 mb-2">Region<span className="text-red-500">*</span></label>
            <div className="relative">
              <select
                id="region"
                name="region"
                value={formData.region}
                onChange={handleInputChange}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500 appearance-none"
                required
              >
                <option value="" disabled>Select Region</option>
                <option value="North America">North America</option>
                <option value="South America">South America</option>
                <option value="Europe">Europe</option>
                <option value="Asia">Asia</option>
                <option value="Africa">Africa</option>
                <option value="Oceania">Oceania</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Country */}
          <div>
            <label htmlFor="country" className="block text-sm font-medium text-gray-600 mb-2">Country<span className="text-red-500">*</span></label>
            <div className="relative">
              <select
                id="country"
                name="country"
                value={formData.country}
                onChange={handleInputChange}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500 appearance-none"
                required
              >
                <option value="" disabled>Select Country</option>
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Canada">Canada</option>
                <option value="Australia">Australia</option>
                <option value="Germany">Germany</option>
                <option value="France">France</option>
                <option value="Japan">Japan</option>
                <option value="China">China</option>
                <option value="India">India</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Industry Sector */}
          <div>
            <label htmlFor="industry" className="block text-sm font-medium text-gray-600 mb-2">Industry Sector<span className="text-red-500">*</span></label>
            <div className="relative">
              <select
                id="industry"
                name="industry"
                value={formData.industry}
                onChange={handleInputChange}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500 appearance-none"
                required
              >
                <option value="" disabled>Select Sector</option>
                <option value="Technology">Technology</option>
                <option value="Finance">Finance</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Manufacturing">Manufacturing</option>
                <option value="Retail">Retail</option>
                <option value="Energy">Energy</option>
                <option value="Transportation">Transportation</option>
                <option value="Education">Education</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Number of Locations */}
          <div>
            <label htmlFor="locations" className="block text-sm font-medium text-gray-600 mb-2">Number of Locations</label>
            <div className="relative">
              <select
                id="locations"
                name="locations"
                value={formData.locations}
                onChange={handleInputChange}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500 appearance-none"
              >
                <option value="" disabled>e.g 50</option>
                <option value="1-10">1-10</option>
                <option value="11-50">11-50</option>
                <option value="51-100">51-100</option>
                <option value="101-500">101-500</option>
                <option value="500+">500+</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Number of Employees */}
          <div>
            <label htmlFor="employees" className="block text-sm font-medium text-gray-600 mb-2">Number of Employees</label>
            <div className="relative">
              <select
                id="employees"
                name="employees"
                value={formData.employees}
                onChange={handleInputChange}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500 appearance-none"
              >
                <option value="" disabled>Select range</option>
                <option value="1-50">1-50</option>
                <option value="51-200">51-200</option>
                <option value="201-500">201-500</option>
                <option value="501-1000">501-1000</option>
                <option value="1001-5000">1001-5000</option>
                <option value="5000+">5000+</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Estimated Assets Value */}
          <div>
            <label htmlFor="assets" className="block text-sm font-medium text-gray-600 mb-2">Estimated Assets Value</label>
            <div className="relative">
              <select
                id="assets"
                name="assets"
                value={formData.assets}
                onChange={handleInputChange}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500 appearance-none"
              >
                <option value="" disabled>Select range</option>
                <option value="< $1M">Less than $1M</option>
                <option value="$1M - $10M">$1M - $10M</option>
                <option value="$10M - $50M">$10M - $50M</option>
                <option value="$50M - $100M">$50M - $100M</option>
                <option value="$100M - $500M">$100M - $500M</option>
                <option value="$500M - $1B">$500M - $1B</option>
                <option value="> $1B">More than $1B</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
            </div>
          </div>

          {/* Strategic Documents & Resources */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">Strategic Documents & Resources</label>
            <FileUpload 
              onFileSelected={handleDocumentUpload} 
              accept=".pdf,.doc,.docx,.txt,.xls,.xlsx"
              placeholder="Click to upload or drag and drop"
              className="h-32"
            />
            <p className="text-xs text-gray-500 mt-1">PDF, DOCX, XLSX, TXT files (30MB each)</p>
          </div>
        </div>
      </div>

      {/* AI Enhancement Section */}
      <div className="bg-teal-50 border border-teal-100 rounded-lg p-4 mt-6">
        <div className="flex items-start">
          <div className="flex-shrink-0 mt-0.5">
            <svg className="h-5 w-5 text-teal-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2h-1V9z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-teal-800">AI Enhancement</h3>
            <p className="text-sm text-teal-700 mt-1">
              Our AI will analyze uploaded documents to extract key strategic themes, sustainability commitments, and business priorities to provide more contextual insights and recommendations tailored to your specific situation.
            </p>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="flex justify-end">
        <button
          type="submit"
          className="px-6 py-2.5 bg-teal-600 text-white rounded-md hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 font-medium text-sm shadow-sm"
        >
          Save Changes
        </button>
      </div>
    </form>
  );
}