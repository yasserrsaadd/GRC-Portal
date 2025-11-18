"use client";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { AlertCircle, CheckCircle, Download, Eye, FileText, Trash2 } from "lucide-react";
import { useState } from "react";

interface DocumentData {
  id: string;
  filename: string;
  scheme: string;
  category: string;
  uploadedTime: string;
  consumption: string;
  extracted: {
    country: boolean;
    year: boolean;
    consumption: boolean;
    customerDetails: boolean;
    emissionFactors: boolean;
  };
  accountNumber?: string;
  billingPeriod?: string;
  serviceAddress?: string;
  electricityConsumption?: string;
  standingCharge?: string;
  unitRate?: string;
  totalCost?: string;
  carbonEmissions?: string;
  emissionSource?: string;
}

const mockDocuments: DocumentData[] = [
  {
    id: "1",
    filename: "british-gas-jan-2023.pdf",
    scheme: "Energy Bills Support Scheme",
    category: "Electricity",
    uploadedTime: "2 hours ago",
    consumption: "1,091 kWh detected",
    extracted: {
      country: true,
      year: true,
      consumption: true,
      customerDetails: true,
      emissionFactors: false,
    },
    accountNumber: "BG-234567890",
    billingPeriod: "January 2023",
    serviceAddress: "123 High Street, London, SW1A 1AA",
    electricityConsumption: "1,091 kWh",
    standingCharge: "£23.45",
    unitRate: "£0.19/kWh",
    totalCost: "£234.56",
    carbonEmissions: "456.7 kg CO2e",
    emissionSource: "Calculated using Defra 2023 emission factors",
  },
  {
    id: "2",
    filename: "british-gas-jan-2023.pdf",
    scheme: "Energy Bills Support Scheme",
    category: "Gas",
    uploadedTime: "2 hours ago",
    consumption: "1,091 kWh detected",
    extracted: {
      country: true,
      year: true,
      consumption: true,
      customerDetails: true,
      emissionFactors: true,
    },
  },
];

export default function AiCardList() {
  const [selectedDoc, setSelectedDoc] = useState<DocumentData | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleCardClick = (doc: DocumentData) => {
    setSelectedDoc(doc);
    setIsDialogOpen(true);
  };

  const getStatusBadge = (extracted: DocumentData["extracted"]) => {
    const hasReviewNeeded = !extracted.emissionFactors;
    if (hasReviewNeeded) {
      return (
        <span className="px-3 py-1 text-xs font-medium rounded-full bg-orange-100 text-orange-700">
          Needs Review
        </span>
      );
    }
    return (
      <span className="px-3 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">
        Processed
      </span>
    );
  };

  return (
    <div className="w-full  mx-auto p-6">
      <h2 className="text-2xl font-semibold mb-4">Uploaded Documents (2)</h2>

      <div className="space-y-4">
        {mockDocuments.map((doc) => (
          <div
            key={doc.id}
            onClick={() => handleCardClick(doc)}
            className="border-l-4 border-teal-500 bg-background rounded-lg shadow-sm p-6 cursor-pointer hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4 flex-1">
                <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-teal-600" />
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-900 dark:text-teal-700 mb-1">{doc.filename}</h3>
                  <p className="text-sm text-gray-600 mb-2">
                    {doc.scheme} • {doc.category}
                  </p>
                  <p className="text-xs text-gray-500 mb-3">
                    Uploaded {doc.uploadedTime} • {doc.consumption}
                  </p>

                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700">Automatically extracted</span>
                    </div>
                    <div className="text-xs text-gray-600 ml-6">
                      Country, Year, Consumption, Customer Details
                    </div>

                    {!doc.extracted.emissionFactors && (
                      <>
                        <div className="flex items-center gap-2 text-sm">
                          <AlertCircle className="w-4 h-4 text-orange-600" />
                          <span className="text-gray-700">Manual review needed</span>
                        </div>
                        <div className="text-xs text-gray-600 ml-6">Emission factors</div>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-2 ml-4">
                <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Eye className="w-5 h-5 text-gray-600" />
                </button>
                <button disabled className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Download className="w-5 h-5 text-gray-600" />
                </button>
                <button disabled className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                  <Trash2 className="w-5 h-5 text-red-600" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle className="text-xl font-semibold">
                {selectedDoc?.filename}
              </DialogTitle>
              <button
                onClick={() => setIsDialogOpen(false)}
                className="rounded-full p-1 hover:bg-gray-100"
              >
              </button>
            </div>
            <p className="text-sm text-gray-600">British Gas</p>
          </DialogHeader>

          {selectedDoc && (
            <div className="space-y-6 mt-4">
              {/* Status Badges */}
              <div className="flex gap-2 bg-background">
                <span className="px-3 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-700">
                  Electricity
                </span>
                <span className="px-3 py-1 text-xs font-medium rounded-full bg-green-100 text-green-700">
                  Processed
                </span>
                <span className="px-3 py-1 text-xs font-medium rounded-full bg-orange-100 text-orange-700">
                  Needs Review
                </span>
              </div>

              {/* Account Information */}
              <div className="bg-gray-50 rounded-lg p-4 dark:bg-background">
                <h3 className="text-teal-600 font-semibold mb-4">Account Information</h3>
                <div className="space-y-3">
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600 text-sm">Account Number</span>
                    <span className="font-medium text-sm">{selectedDoc.accountNumber}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600 text-sm">Billing Period</span>
                    <span className="font-medium text-sm">{selectedDoc.billingPeriod}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600 text-sm">Service Address</span>
                    <span className="font-medium text-sm text-right">{selectedDoc.serviceAddress}</span>
                  </div>
                </div>
              </div>

              {/* Consumption Details */}
              <div className="bg-gray-50 rounded-lg p-4 dark:bg-background">
                <h3 className="text-teal-600 font-semibold mb-4">Consumption Details</h3>
                <div className="space-y-3">
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600 text-sm">Electricity Consumption</span>
                    <span className="font-medium text-sm">{selectedDoc.electricityConsumption}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600 text-sm">Standing Charge</span>
                    <span className="font-medium text-sm">{selectedDoc.standingCharge}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600 text-sm">Unit Rate</span>
                    <span className="font-medium text-sm">{selectedDoc.unitRate}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-gray-600 text-sm">Total Cost</span>
                    <span className="font-medium text-sm">{selectedDoc.totalCost}</span>
                  </div>
                </div>
              </div>

              {/* Carbon Emissions */}
              <div className="bg-teal-50 border-l-4 border-teal-500 p-4 rounded dark:bg-background">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-teal-600">🌱</span>
                  <span className="text-sm text-gray-600">Carbon Emissions</span>
                </div>
                <p className="text-2xl font-bold text-teal-600 mb-1">
                  {selectedDoc.carbonEmissions}
                </p>
                <p className="text-xs text-gray-500">{selectedDoc.emissionSource}</p>
              </div>

              {/* AI Extracted Data */}
              <div className="bg-white rounded-lg border border-gray-200 p-4 dark:bg-background">
                <h3 className="text-teal-600 font-semibold mb-4">AI Extracted Data</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700 text-sm">Country</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700 text-sm">Year</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700 text-sm">Consumption</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-gray-700 text-sm">Customer Details</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <AlertCircle className="w-4 h-4 text-orange-600" />
                      <span className="text-gray-700 text-sm">Emission factors</span>
                    </div>
                    <span className="text-xs text-orange-600 font-medium">Review Required</span>
                  </div>
                </div>
              </div>

              {/* Document Preview Placeholder */}
              <div className="bg-gray-50 rounded-lg p-8 text-center dark:bg-background">
                <FileText className="w-16 h-16 text-gray-400 mx-auto mb-3" />
                <p className="text-gray-600 font-medium">Document Preview</p>
                <p className="text-sm text-gray-500">PDF preview would appear here</p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <Button variant="outline" className="flex-1">
                  Download PDF
                </Button>
                <Button className="flex-2 bg-teal-600 hover:bg-teal-700">
                  Approve & Continue
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}