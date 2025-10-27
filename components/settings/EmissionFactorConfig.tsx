'use client';

import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface EmissionFactor {
  id: string;
  specificFactor: string;
  assets: string;
  emissionSources: string;
  activity: string;
  eFactors: string;
  uom: string;
  source: string;
}

export function EmissionFactorConfig() {
  const [factors, setFactors] = useState<EmissionFactor[]>([
    {
      id: '1',
      specificFactor: '-',
      assets: '-',
      emissionSources: '-',
      activity: '-',
      eFactors: '-',
      uom: '-',
      source: '-',
    },
    {
      id: '2',
      specificFactor: '-',
      assets: '-',
      emissionSources: '-',
      activity: '-',
      eFactors: '-',
      uom: '-',
      source: '-',
    },
    {
      id: '3',
      specificFactor: '-',
      assets: '-',
      emissionSources: '-',
      activity: '-',
      eFactors: '-',
      uom: '-',
      source: '-',
    },
    {
      id: '4',
      specificFactor: '-',
      assets: '-',
      emissionSources: '-',
      activity: '-',
      eFactors: '-',
      uom: '-',
      source: '-',
    },
    {
      id: '5',
      specificFactor: '-',
      assets: '-',
      emissionSources: '-',
      activity: '-',
      eFactors: '-',
      uom: '-',
      source: '-',
    },
    {
      id: '6',
      specificFactor: '-',
      assets: '-',
      emissionSources: '-',
      activity: '-',
      eFactors: '-',
      uom: '-',
      source: '-',
    },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedAsset, setSelectedAsset] = useState('');
  const [selectedEmission, setSelectedEmission] = useState('');
  const itemsPerPage = 10;

  const filteredFactors = factors.filter(factor => 
    Object.values(factor).some(value => 
      value.toString().toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  const paginatedFactors = filteredFactors.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPages = Math.ceil(filteredFactors.length / itemsPerPage);

  return (
    <div className="p-6">
      <div className="flex items-center mb-6">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-4">
            <div className="w-6 h-3 bg-gray-300 rounded-full relative">
              <div className="absolute left-0 top-0 w-1/2 h-full bg-teal-500 rounded-full"></div>
            </div>
            <span className="text-sm font-medium">Tier 2 Factor</span>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-1">Select Assets</label>
              <div className="relative">
                <Input 
                  placeholder="Select Asset" 
                  value={selectedAsset}
                  onChange={(e) => setSelectedAsset(e.target.value)}
                  className="pr-8"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </div>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium mb-1">Select Emission Source</label>
              <div className="relative">
                <Input 
                  placeholder="Select Emission Source" 
                  value={selectedEmission}
                  onChange={(e) => setSelectedEmission(e.target.value)}
                  className="pr-8"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path>
                  </svg>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3 mb-6">
            <p className="text-sm text-yellow-800">Select at least one Asset and Emission source</p>
          </div>
        </div>
      </div>

      <div className="mb-6">
        <h2 className="text-lg font-medium text-gray-800 mb-2">Custom factor List</h2>
        <div className="mb-4">
          <Input
            placeholder="Search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="max-w-xs"
          />
        </div>
      </div>

      <div className="bg-white rounded-lg border shadow-sm overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[50px]"></TableHead>
              <TableHead>Specific Factor</TableHead>
              <TableHead>Assets</TableHead>
              <TableHead>Emission Sources</TableHead>
              <TableHead>Activity</TableHead>
              <TableHead>eFactors</TableHead>
              <TableHead>UOM</TableHead>
              <TableHead>Source</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedFactors.map((factor) => (
              <TableRow key={factor.id}>
                <TableCell className="font-medium">
                  <input type="checkbox" className="rounded border-gray-300" />
                </TableCell>
                <TableCell>{factor.specificFactor}</TableCell>
                <TableCell>{factor.assets}</TableCell>
                <TableCell>{factor.emissionSources}</TableCell>
                <TableCell>{factor.activity}</TableCell>
                <TableCell>{factor.eFactors}</TableCell>
                <TableCell>{factor.uom}</TableCell>
                <TableCell>{factor.source}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4">
          <div className="text-sm text-gray-500">
            Showing {(currentPage - 1) * itemsPerPage + 1} to {Math.min(currentPage * itemsPerPage, filteredFactors.length)} of {filteredFactors.length}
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
    </div>
  );
}