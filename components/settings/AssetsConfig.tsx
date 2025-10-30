'use client';

import type React from 'react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface Asset {
  id: string;
  name: string;
  emissionSource: string;
  siteName: string;
  assetName: string;
  country: string;
  assetReference: string;
  additionalNotes?: string;
}

export function AssetsConfig() {
  const [assets, setAssets] = useState<Asset[]>([
    {
      id: '1',
      name: 'User',
      emissionSource: 'Manager',
      siteName: 'ahmedmohsen@gmail.com',
      assetName: 'User',
      country: 'Egypt',
      assetReference: '24/05/2024 3:05 pm',
    },
    {
      id: '2',
      name: 'User',
      emissionSource: 'Manager',
      siteName: 'ahmedmohsen@gmail.com',
      assetName: 'User',
      country: 'United Kingdom',
      assetReference: '24/05/2024 3:05 pm',
    },
    {
      id: '3',
      name: 'User',
      emissionSource: 'Manager',
      siteName: 'ahmedmohsen@gmail.com',
      assetName: 'User',
      country: 'Qatar',
      assetReference: '24/05/2024 3:05 pm',
    },
    {
      id: '4',
      name: 'User',
      emissionSource: 'Manager',
      siteName: 'ahmedmohsen@gmail.com',
      assetName: 'User',
      country: 'United Kingdom',
      assetReference: '24/05/2024 3:05 pm',
    },
    {
      id: '5',
      name: 'Moderator',
      emissionSource: 'Manager',
      siteName: 'ahmedmohsen@gmail.com',
      assetName: 'Moderator',
      country: 'Egypt',
      assetReference: '24/05/2024 3:05 pm',
    },
    {
      id: '6',
      name: 'User',
      emissionSource: 'Manager',
      siteName: 'ahmedmohsen@gmail.com',
      assetName: 'User',
      country: 'United Kingdom',
      assetReference: '24/05/2024 3:05 pm',
    },
  ]);

  const [isAddAssetOpen, setIsAddAssetOpen] = useState(false);
  const [newAsset, setNewAsset] = useState<Partial<Asset>>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredAssets = assets.filter(asset => 
    Object.values(asset).some(value => 
      value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const paginatedAssets = filteredAssets.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(filteredAssets.length / itemsPerPage);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setNewAsset(prev => ({ ...prev, [name]: value }));
  };

  const handleAddAsset = () => {
    const asset = {
      id: (assets.length + 1).toString(),
      name: newAsset.name || '',
      emissionSource: newAsset.emissionSource || '',
      siteName: newAsset.siteName || '',
      assetName: newAsset.assetName || '',
      country: newAsset.country || '',
      assetReference: new Date().toLocaleString(),
      additionalNotes: newAsset.additionalNotes,
    };
    
    setAssets([...assets, asset]);
    setNewAsset({});
    setIsAddAssetOpen(false);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-medium text-teal-700">Assets</h2>
          <p className="text-sm text-gray-500">Manage your company assets and their emission sources</p>
        </div>
        <Button 
          onClick={() => setIsAddAssetOpen(true)}
          className="bg-teal-600 hover:bg-teal-700"
        >
          + Add Asset
        </Button>
      </div>

      <div className="mb-4">
        <Input
          placeholder="Search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-xs"
        />
      </div>

      <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]"></TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Emission Sources</TableHead>
              <TableHead>Site Name</TableHead>
              <TableHead>Asset Name</TableHead>
              <TableHead>Country</TableHead>
              <TableHead>Asset Reference</TableHead>
              <TableHead>Additional Notes</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedAssets.map((asset) => (
              <TableRow key={asset.id}>
                <TableCell className="font-medium">
                  <input type="checkbox" className="rounded border-gray-300" />
                </TableCell>
                <TableCell>{asset.name}</TableCell>
                <TableCell>{asset.emissionSource}</TableCell>
                <TableCell>{asset.siteName}</TableCell>
                <TableCell>{asset.assetName}</TableCell>
                <TableCell>{asset.country}</TableCell>
                <TableCell>{asset.assetReference}</TableCell>
                <TableCell>{asset.additionalNotes || '-'}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4">
          <div className="text-sm text-gray-500">
            Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredAssets.length)} of {filteredAssets.length}
          </div>
          <div className="flex space-x-1">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
            >
              &lt;
            </Button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const pageNumber = i + 1;
              return (
                <Button
                  key={i}
                  variant={pageNumber === currentPage ? "default" : "outline"}
                  size="sm"
                  onClick={() => setCurrentPage(pageNumber)}
                  className={pageNumber === currentPage ? "bg-teal-600" : ""}
                >
                  {pageNumber}
                </Button>
              );
            })}
            {totalPages > 5 && <span className="px-2">...</span>}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
            >
              &gt;
            </Button>
          </div>
        </div>
      )}

    <Dialog open={isAddAssetOpen} onOpenChange={setIsAddAssetOpen}>
  <DialogContent className="sm:max-w-[500px] bg-white">
    <DialogHeader>
      <DialogTitle>Add Departments/Assets</DialogTitle>
    </DialogHeader>
    <div className="grid gap-4 py-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col space-y-1.5">
          <label htmlFor="name" className="text-sm font-medium">Select Department/Project</label>
          <select
            id="name"
            name="name"
            value={newAsset.name || ''}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
              const { name, value } = e.target;
              setNewAsset(prev => ({ ...prev, [name]: value }));
            }}
            className="w-full p-2 border rounded"
          >
            <option value="">Select Department/Project...</option>
            <option value="department1">Department 1</option>
            <option value="department2">Department 2</option>
            <option value="project1">Project 1</option>
          </select>
        </div>
        <div className="flex flex-col space-y-1.5">
          <label htmlFor="emissionSource" className="text-sm font-medium">Select Emission</label>
          <select
            id="emissionSource"
            name="emissionSource"
            value={newAsset.emissionSource || ''}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
              const { name, value } = e.target;
              setNewAsset(prev => ({ ...prev, [name]: value }));
            }}
            className="w-full p-2 border rounded"
          >
            <option value="">Select Emission Source...</option>
            <option value="source1">Source 1</option>
            <option value="source2">Source 2</option>
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col space-y-1.5">
          <label htmlFor="siteName" className="text-sm font-medium">Site Name</label>
          <Input
            id="siteName"
            name="siteName"
            placeholder="Enter Site Name..."
            value={newAsset.siteName || ''}
            onChange={handleInputChange}
          />
        </div>
        <div className="flex flex-col space-y-1.5">
          <label htmlFor="assetName" className="text-sm font-medium">Asset Name</label>
          <Input
            id="assetName"
            name="assetName"
            placeholder="Enter Asset Name..."
            value={newAsset.assetName || ''}
            onChange={handleInputChange}
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col space-y-1.5">
          <label htmlFor="country" className="text-sm font-medium">Select Country</label>
          <select
            id="country"
            name="country"
            value={newAsset.country || ''}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
              const { name, value } = e.target;
              setNewAsset(prev => ({ ...prev, [name]: value }));
            }}
            className="w-full p-2 border rounded"
          >
            <option value="">Select Country...</option>
            <option value="usa">USA</option>
            <option value="uk">UK</option>
            <option value="canada">Canada</option>
          </select>
        </div>
        <div className="flex flex-col space-y-1.5">
          <label htmlFor="reference" className="text-sm font-medium">Reference</label>
          <Input
            id="reference"
            name="reference"
            placeholder="Enter Asset Reference..."
            value={newAsset.assetReference || ''}
            onChange={handleInputChange}
          />
        </div>
      </div>
      <div className="flex flex-col space-y-1.5">
        <label htmlFor="additionalNotes" className="text-sm font-medium">Notes</label>
        <Input
          id="additionalNotes"
          name="additionalNotes"
          placeholder="Enter Additional Notes..."
          value={newAsset.additionalNotes || ''}
          onChange={handleInputChange}
        />
      </div>
    </div>
    <DialogFooter className="flex justify-between">
      <Button variant="outline" onClick={() => setIsAddAssetOpen(false)}>Cancel</Button>
      <Button onClick={handleAddAsset} className="bg-teal-600 hover:bg-teal-700">Save</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
    </div>
  );
}