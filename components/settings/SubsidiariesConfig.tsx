'use client';

import type React from 'react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface SubsidiaryCompany {
  id: string;
  name: string;
  location: string; // For backward compatibility
  region: string;
  country: string;
  industrySector: string;
  numberOfEmployees: string;
  numberOfLocations: string;
  email: string;
  logo?: File | null;
  isActive: boolean;
}

interface NewSubsidiaryForm {
  name: string;
  email: string;
  region: string;
  country: string;
  industrySector: string;
  numberOfEmployees: string;
  numberOfLocations: string;
  logo?: File | null;
}

export function SubsidiariesConfig() {
  const [subsidiaries, setSubsidiaries] = useState<SubsidiaryCompany[]>([
    {
      id: '1',
      name: 'Subsidiary 1',
      location: 'South America',
      region: 'South America',
      country: 'Brazil',
      industrySector: 'Energy',
      numberOfEmployees: '51-200',
      numberOfLocations: '2-5',
      email: 'subsidiary1@greenenergy.co',
      logo: null,
      isActive: true
    },
    {
      id: '2',
      name: 'Subsidiary 2',
      location: 'South America',
      region: 'South America',
      country: 'Argentina',
      industrySector: 'Manufacturing',
      numberOfEmployees: '201-500',
      numberOfLocations: '6-10',
      email: 'subsidiary2@greenenergy.co',
      logo: null,
      isActive: true
    }
  ]);
  
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newSubsidiary, setNewSubsidiary] = useState<NewSubsidiaryForm>({
    name: '',
    email: '',
    region: '',
    country: '',
    industrySector: '',
    numberOfEmployees: '',
    numberOfLocations: '',
    logo: null
  });

  const handleDeleteSubsidiary = (id: string) => {
    setSubsidiaries(subsidiaries.filter(sub => sub.id !== id));
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewSubsidiary(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSelectChange = (field: string, value: string) => {
    setNewSubsidiary(prev => ({
      ...prev,
      [field]: value
    }));
  };
  
  const handleLogoUpload = (file: File | null) => {
    setNewSubsidiary(prev => ({
      ...prev,
      logo: file
    }));
  };
  
  const handleAddSubsidiary = () => {
    // Simple validation
    if (!newSubsidiary.name || !newSubsidiary.email || !newSubsidiary.region || !newSubsidiary.country || !newSubsidiary.industrySector) {
      return;
    }
    
    const newId = (subsidiaries.length + 1).toString();
    const newSubsidiaryWithId = {
      id: newId,
      name: newSubsidiary.name,
      location: newSubsidiary.region, // Using region as location for backward compatibility
      region: newSubsidiary.region,
      country: newSubsidiary.country,
      industrySector: newSubsidiary.industrySector,
      numberOfEmployees: newSubsidiary.numberOfEmployees,
      numberOfLocations: newSubsidiary.numberOfLocations,
      email: newSubsidiary.email,
      logo: newSubsidiary.logo,
      isActive: true
    };
    
    setSubsidiaries([...subsidiaries, newSubsidiaryWithId]);
    setIsAddDialogOpen(false);
    setNewSubsidiary({
      name: '',
      email: '',
      region: '',
      country: '',
      industrySector: '',
      numberOfEmployees: '',
      numberOfLocations: '',
      logo: null
    });
  };

  return (
    <div>
      <h2 className="text-xl font-medium text-teal-700 mb-2">Configure Subsidiaries</h2>
      <p className="text-sm text-gray-500 mb-6">Add and configure your subsidiary companies and business units</p>
      
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="font-medium text-gray-800">Subsidiary Companies</h3>
            <p className="text-sm text-gray-500">{subsidiaries.length} subsidiaries configured</p>
          </div>
          <Button 
            className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-md flex items-center gap-1 shadow-sm"
            onClick={() => setIsAddDialogOpen(true)}
          >
            <span className="text-lg font-bold">+</span>
            <span>Add Subsidiary</span>
          </Button>
        </div>
        
        <div className="space-y-4">
          {subsidiaries.map((subsidiary) => (
            <div key={subsidiary.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center">
                <div className="bg-teal-100 rounded-full p-2 mr-4 flex-shrink-0">
                  {subsidiary.logo ? (
                    <img 
                      src={URL.createObjectURL(subsidiary.logo)} 
                      alt={`${subsidiary.name} logo`} 
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  ) : (
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 12C14.21 12 16 10.21 16 8C16 5.79 14.21 4 12 4C9.79 4 8 5.79 8 8C8 10.21 9.79 12 12 12ZM12 14C9.33 14 4 15.34 4 18V20H20V18C20 15.34 14.67 14 12 14Z" fill="#0D9488"/>
                    </svg>
                  )}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium">{subsidiary.name}</h4>
                  <div className="grid grid-cols-2 gap-2 mt-1">
                    <div className="text-sm text-gray-500 flex items-center gap-2">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 2C8.13 2 5 5.13 5 9C5 14.25 12 22 12 22C12 22 19 14.25 19 9C19 5.13 15.87 2 12 2ZM12 11.5C10.62 11.5 9.5 10.38 9.5 9C9.5 7.62 10.62 6.5 12 6.5C13.38 6.5 14.5 7.62 14.5 9C14.5 10.38 13.38 11.5 12 11.5Z" fill="#9CA3AF"/>
                      </svg>
                      <span>{subsidiary.region}, {subsidiary.country}</span>
                    </div>
                    <div className="text-sm text-gray-500 flex items-center gap-2">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 4H4C2.9 4 2.01 4.9 2.01 6L2 18C2 19.1 2.9 20 4 20H20C21.1 20 22 19.1 22 18V6C22 4.9 21.1 4 20 4ZM20 8L12 13L4 8V6L12 11L20 6V8Z" fill="#9CA3AF"/>
                      </svg>
                      <span>{subsidiary.email}</span>
                    </div>
                    <div className="text-sm text-gray-500 flex items-center gap-2">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 7V3H2v18h20V7H12zM6 19H4v-2h2v2zm0-4H4v-2h2v2zm0-4H4V9h2v2zm0-4H4V5h2v2zm4 12H8v-2h2v2zm0-4H8v-2h2v2zm0-4H8V9h2v2zm0-4H8V5h2v2zm10 12h-8v-2h2v-2h-2v-2h2v-2h-2V9h8v10zm-2-8h-2v2h2v-2zm0 4h-2v2h2v-2z" fill="#9CA3AF"/>
                      </svg>
                      <span>{subsidiary.industrySector}</span>
                    </div>
                    <div className="text-sm text-gray-500 flex items-center gap-2">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" fill="#9CA3AF"/>
                      </svg>
                      <span>{subsidiary.numberOfEmployees} employees</span>
                    </div>
                  </div>
                </div>
                <div className="ml-4">
                  <button 
                    className="text-red-500 hover:text-red-700 text-sm font-medium"
                    onClick={() => handleDeleteSubsidiary(subsidiary.id)}
                  >
                    Deactivate
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Add Subsidiary Dialog */}
<Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
    <DialogContent className="sm:max-w-[500px] p-0 overflow-hidden">
      <DialogHeader className="px-6 pt-6 pb-2">
        <DialogTitle className="text-xl font-medium">Add Subsidiary</DialogTitle>
      </DialogHeader>
      <div className="grid gap-4 px-6 py-4">
        <div className="grid grid-cols-2 items-center gap-4">
          <Label htmlFor="name" className="text-right text-gray-600 text-sm">
            Company Name<span className="text-red-500">*</span>
          </Label>
          <Input
            id="name"
            name="name"
            placeholder="Enter your company name"
            value={newSubsidiary.name}
            onChange={handleInputChange}
            className="col-span-1 border-gray-200 focus:border-teal-500 focus:ring-teal-500 h-10"
          />
        </div>
        <div className="grid grid-cols-2 items-center gap-4">
          <Label htmlFor="email" className="text-right text-gray-600 text-sm">
            Company Email <span className="text-red-500">*</span>
          </Label>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your company email"
            value={newSubsidiary.email}
            onChange={handleInputChange}
            className="col-span-1 border-gray-200 focus:border-teal-500 focus:ring-teal-500 h-10"
          />
        </div>
        <div className="grid grid-cols-2 items-center gap-4">
          <Label htmlFor="region" className="text-right text-gray-600 text-sm">
            Region<span className="text-red-500">*</span>
          </Label>
          <Select 
            value={newSubsidiary.region} 
            onValueChange={(value) => handleSelectChange('region', value)}
          >
            <SelectTrigger className="col-span-1 border-gray-200 focus:border-teal-500 focus:ring-teal-500 h-10">
              <SelectValue placeholder="Select Region" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="North America">North America</SelectItem>
              <SelectItem value="South America">South America</SelectItem>
              <SelectItem value="Europe">Europe</SelectItem>
              <SelectItem value="Asia">Asia</SelectItem>
              <SelectItem value="Africa">Africa</SelectItem>
              <SelectItem value="Australia">Australia</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-2 items-center gap-4">
          <Label htmlFor="country" className="text-right text-gray-600 text-sm">
            Country<span className="text-red-500">*</span>
          </Label>
          <Input
            id="country"
            name="country"
            placeholder="Enter country"
            value={newSubsidiary.country}
            onChange={handleInputChange}
            className="col-span-1 border-gray-200 focus:border-teal-500 focus:ring-teal-500 h-10"
          />
        </div>
        <div className="grid grid-cols-2 items-center gap-4">
          <Label htmlFor="industrySector" className="text-right text-gray-600 text-sm">
            Industry Sector<span className="text-red-500">*</span>
          </Label>
          <Select 
            value={newSubsidiary.industrySector} 
            onValueChange={(value) => handleSelectChange('industrySector', value)}
          >
            <SelectTrigger className="col-span-1 border-gray-200 focus:border-teal-500 focus:ring-teal-500 h-10">
              <SelectValue placeholder="Select Sector" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Energy">Energy</SelectItem>
              <SelectItem value="Manufacturing">Manufacturing</SelectItem>
              <SelectItem value="Technology">Technology</SelectItem>
              <SelectItem value="Healthcare">Healthcare</SelectItem>
              <SelectItem value="Finance">Finance</SelectItem>
              <SelectItem value="Retail">Retail</SelectItem>
              <SelectItem value="Transportation">Transportation</SelectItem>
              <SelectItem value="Agriculture">Agriculture</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-2 items-center gap-4">
          <Label htmlFor="numberOfEmployees" className="text-right text-gray-600 text-sm">
            Number of Employees
          </Label>
          <Select 
            value={newSubsidiary.numberOfEmployees} 
            onValueChange={(value) => handleSelectChange('numberOfEmployees', value)}
          >
            <SelectTrigger className="col-span-1 border-gray-200 focus:border-teal-500 focus:ring-teal-500 h-10">
              <SelectValue placeholder="Select range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1-10">1-10</SelectItem>
              <SelectItem value="11-50">11-50</SelectItem>
              <SelectItem value="51-200">51-200</SelectItem>
              <SelectItem value="201-500">201-500</SelectItem>
              <SelectItem value="501-1000">501-1000</SelectItem>
              <SelectItem value="1001-5000">1001-5000</SelectItem>
              <SelectItem value="5001+">5001+</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-2 items-center gap-4">
          <Label htmlFor="numberOfLocations" className="text-right text-gray-600 text-sm">
            Number of Locations
          </Label>
          <Select 
            value={newSubsidiary.numberOfLocations} 
            onValueChange={(value) => handleSelectChange('numberOfLocations', value)}
          >
            <SelectTrigger className="col-span-1 border-gray-200 focus:border-teal-500 focus:ring-teal-500 h-10">
              <SelectValue placeholder="Select range" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1">1</SelectItem>
              <SelectItem value="2-5">2-5</SelectItem>
              <SelectItem value="6-10">6-10</SelectItem>
              <SelectItem value="11-20">11-20</SelectItem>
              <SelectItem value="21-50">21-50</SelectItem>
              <SelectItem value="51+">51+</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-2 items-center gap-4">
          <Label htmlFor="logo" className="text-right text-gray-600">
            Company Logo
          </Label>
          <div className="col-span-1 border border-dashed border-gray-300 rounded-md p-6 text-center">
            <div className="flex flex-col items-center justify-center space-y-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 13V19H5V13H3V19C3 20.1 3.9 21 5 21H19C20.1 21 21 20.1 21 19V13H19ZM13 13V7H16L12 3L8 7H11V13H13Z" fill="#9CA3AF"/>
              </svg>
              <p className="text-sm text-gray-500 mt-2">Click to upload or drag and drop</p>
              <p className="text-xs text-gray-400">SVG, PNG, JPG (max. 10MB)</p>
              <input 
                type="file" 
                id="logo" 
                className="hidden" 
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;
                  handleLogoUpload(file);
                }}
              />
            </div>
          </div>
        </div>
      </div>
      <DialogFooter className="flex justify-between space-x-4 pt-4">
        <Button 
          type="button" 
          variant="outline" 
          className="flex-1 border-gray-300 text-gray-700 hover:bg-gray-50"
          onClick={() => setIsAddDialogOpen(false)}
        >
          Cancel
        </Button>
        <Button 
          type="button" 
          className="flex-1 bg-teal-600 hover:bg-teal-700 text-white"
          onClick={handleAddSubsidiary}
        >
          Add Subsidiary
        </Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
    </div>
  );
}