'use client';

import { nanoid } from 'nanoid';
import type React from 'react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface Department {
  id: string;
  name: string;
  region: string;
  country: string;
  sector: string;
  numberOfEmployees: string;
  locations: string;
  numberOfAssets: string;
}

interface NewDepartmentForm {
  name: string;
  region: string;
  country: string;
  sector: string;
  numberOfEmployees: string;
  locations: string;
  numberOfAssets: string;
}

export function DepartmentsConfig() {
  const [departments, setDepartments] = useState<Department[]>([
    {
      id: '1',
      name: 'User Name',
      region: 'Region',
      country: 'Egypt',
      sector: 'Sector',
      numberOfEmployees: '-',
      locations: '-',
      numberOfAssets: '-'
    },
    {
      id: '2',
      name: 'User Name',
      region: 'Region',
      country: 'United Kingdom',
      sector: 'Sector',
      numberOfEmployees: '-',
      locations: '-',
      numberOfAssets: '-'
    },
    {
      id: '3',
      name: 'User Name',
      region: 'Region',
      country: 'Qatar',
      sector: 'Sector',
      numberOfEmployees: '-',
      locations: '-',
      numberOfAssets: '-'
    },
    {
      id: '4',
      name: 'User Name',
      region: 'Region',
      country: 'United Kingdom',
      sector: 'Sector',
      numberOfEmployees: '-',
      locations: '-',
      numberOfAssets: '-'
    },
    {
      id: '5',
      name: 'User Name',
      region: 'Region',
      country: 'Egypt',
      sector: 'Sector',
      numberOfEmployees: '-',
      locations: '-',
      numberOfAssets: '-'
    },
    {
      id: '6',
      name: 'User Name',
      region: 'Region',
      country: 'United Kingdom',
      sector: 'Sector',
      numberOfEmployees: '-',
      locations: '-',
      numberOfAssets: '-'
    }
  ]);

  const [newDepartment, setNewDepartment] = useState<NewDepartmentForm>({
    name: '',
    region: '',
    country: '',
    sector: '',
    numberOfEmployees: '',
    locations: '',
    numberOfAssets: ''
  });

  const [showAddDialog, setShowAddDialog] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const totalItems = 89;

  const handleDisableDepartment = (id: string) => {
    setDepartments(departments.filter(dept => dept.id !== id));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewDepartment(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (field: keyof NewDepartmentForm, value: string) => {
    setNewDepartment(prev => ({ ...prev, [field]: value }));
  };

  const handleAddDepartment = () => {
    if (!newDepartment.name || !newDepartment.region || !newDepartment.country || !newDepartment.sector) {
      alert('Please fill in all required fields');
      return;
    }

    const newId = nanoid();
    
    setDepartments([
      ...departments,
      {
        id: newId,
        ...newDepartment
      }
    ]);

    setNewDepartment({
      name: '',
      region: '',
      country: '',
      sector: '',
      numberOfEmployees: '',
      locations: '',
      numberOfAssets: ''
    });

    setShowAddDialog(false);
  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Departments</h2>
        <div className="flex items-center">
          <div className="relative mr-4">
            <input
              type="text"
              placeholder="Search..."
              className="pl-8 pr-4 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-teal-500 focus:border-teal-500"
            />
            <div className="absolute left-3 top-2.5 text-gray-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
          <Button 
            onClick={() => setShowAddDialog(true)} 
            className="bg-teal-600 hover:bg-teal-700 text-white"
          >
            + Add Department/Project
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="w-10 px-6 py-3 text-left">
                <input type="checkbox" className="h-4 w-4 text-teal-600 border-gray-300 rounded" />
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Region
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Country
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Sector
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                No.Employees
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Locations
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                No. of Assets
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {departments.map((department) => (
              <tr key={department.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">
                  <input type="checkbox" className="h-4 w-4 text-teal-600 border-gray-300 rounded" />
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {department.name}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {department.region}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {department.country}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {department.sector}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {department.numberOfEmployees}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {department.locations}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {department.numberOfAssets}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <Button 
                    onClick={() => handleDisableDepartment(department.id)} 
                    variant="destructive" 
                    size="sm"
                    className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1 rounded"
                  >
                    Disable
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="px-6 py-4 flex items-center justify-between border-t border-gray-200">
          <div className="flex items-center text-sm text-gray-500">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            Showing 1 to 10 of 89
          </div>
          <div className="flex items-center space-x-2">
            <button className="px-2 py-1 border border-gray-300 rounded-md text-sm text-gray-500 hover:bg-gray-50">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="px-2 py-1 border border-gray-300 rounded-md text-sm bg-teal-600 text-white">1</button>
            <button className="px-2 py-1 border border-gray-300 rounded-md text-sm text-gray-500 hover:bg-gray-50">2</button>
            <button className="px-2 py-1 border border-gray-300 rounded-md text-sm text-gray-500 hover:bg-gray-50">3</button>
            <button className="px-2 py-1 border border-gray-300 rounded-md text-sm text-gray-500 hover:bg-gray-50">...</button>
            <button className="px-2 py-1 border border-gray-300 rounded-md text-sm text-gray-500 hover:bg-gray-50">8</button>
            <button className="px-2 py-1 border border-gray-300 rounded-md text-sm text-gray-500 hover:bg-gray-50">9</button>
            <button className="px-2 py-1 border border-gray-300 rounded-md text-sm text-gray-500 hover:bg-gray-50">10</button>
            <button className="px-2 py-1 border border-gray-300 rounded-md text-sm text-gray-500 hover:bg-gray-50">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>

   <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="sm:max-w-[600px] bg-white p-6 rounded-lg shadow-lg">
          <DialogHeader>
            <DialogTitle className="text-xl font-semibold text-teal-800 font-arial">Add Departments</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex items-center">
              <Label htmlFor="region" className="w-1/3 text-right text-teal-800 text-sm font-arial font-medium">
                Region
              </Label>
              <select id="region" className="w-2/3 border border-teal-300 rounded-md focus:border-teal-500 focus:ring-teal-500 h-10 bg-white">
                <option value="">Enter your Region</option>
                <option value="North America">North America</option>
                <option value="South America">South America</option>
                <option value="Europe">Europe</option>
                <option value="Asia">Asia</option>
                <option value="Africa">Africa</option>
                <option value="Australia">Australia</option>
              </select>
            </div>
            <div className="flex items-center">
              <Label htmlFor="country" className="w-1/3 text-right text-teal-800 text-sm font-arial font-medium">
                Country
              </Label>
              <select id="country" className="w-2/3 border border-teal-300 rounded-md focus:border-teal-500 focus:ring-teal-500 h-10 bg-white">
                <option value="">Enter your Country</option>
                <option value="United States">United States</option>
                <option value="Canada">Canada</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Germany">Germany</option>
                <option value="France">France</option>
                <option value="Egypt">Egypt</option>
                <option value="Qatar">Qatar</option>
              </select>
            </div>
            <div className="flex items-center">
              <Label htmlFor="sector" className="w-1/3 text-right text-teal-800 text-sm font-arial font-medium">
                Sector
              </Label>
              <select id="sector" className="w-2/3 border border-teal-300 rounded-md focus:border-teal-500 focus:ring-teal-500 h-10 bg-white">
                <option value="">Enter your Sector</option>
                <option value="Energy">Energy</option>
                <option value="Manufacturing">Manufacturing</option>
                <option value="Technology">Technology</option>
                <option value="Healthcare">Healthcare</option>
                <option value="Finance">Finance</option>
                <option value="Retail">Retail</option>
              </select>
            </div>
            <div className="flex items-center">
              <Label htmlFor="numberOfEmployees" className="w-1/3 text-right text-teal-800 text-sm font-arial font-medium">
                No. of Employees
              </Label>
              <select id="numberOfEmployees" className="w-2/3 border border-teal-300 rounded-md focus:border-teal-500 focus:ring-teal-500 h-10 bg-white">
                <option value="">Enter your No. of Employees</option>
                <option value="1-10">1-10</option>
                <option value="11-50">11-50</option>
                <option value="51-200">51-200</option>
                <option value="201-500">201-500</option>
                <option value="501+">501+</option>
              </select>
            </div>
            <div className="flex items-center">
              <Label htmlFor="locations" className="w-1/3 text-right text-teal-800 text-sm font-arial font-medium">
                Locations
              </Label>
              <select id="locations" className="w-2/3 border border-teal-300 rounded-md focus:border-teal-500 focus:ring-teal-500 h-10 bg-white">
                <option value="">Enter your Locations</option>
                <option value="1">1</option>
                <option value="2-5">2-5</option>
                <option value="6-10">6-10</option>
                <option value="11+">11+</option>
              </select>
            </div>
            <div className="flex items-center">
              <Label htmlFor="numberOfAssets" className="w-1/3 text-right text-teal-800 text-sm font-arial font-medium">
                No. of Assets
              </Label>
              <select id="numberOfAssets" className="w-2/3 border border-teal-300 rounded-md focus:border-teal-500 focus:ring-teal-500 h-10 bg-white">
                <option value="">Enter your No. of Assets</option>
                <option value="0">0</option>
                <option value="1-5">1-5</option>
                <option value="6-20">6-20</option>
                <option value="21-50">21-50</option>
                <option value="51+">51+</option>
              </select>
            </div>
          </div>
          <DialogFooter className="flex justify-end gap-4 pt-4">
            <Button 
              variant="outline" 
              onClick={() => setShowAddDialog(false)} 
              className="border-teal-300 text-teal-800 hover:bg-gray-50 px-6 py-2 font-arial"
            >
              Cancel
            </Button>
            <Button 
              type="submit" 
              onClick={handleAddDepartment} 
              className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-2 font-arial"
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}