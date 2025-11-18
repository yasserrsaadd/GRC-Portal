import useFetch from '@/hooks/useFetch';
import { Check, Search, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { SimpleModal } from '../SimpleModal';
import { Spinner } from '../ui/spinner';

import { TiAttachment } from "react-icons/ti";

type Risk = { code: string; riskTitle: string; riskLevel: string; riskScore: number };

interface LinkedRisksListProps {
  value: string[];
  onChange: (riskCodes: string[]) => void;
}

const LinkedRisksList = ({ value, onChange }: LinkedRisksListProps) => {
  const { data: availableRisks, isLoading } = useFetch('S3', 'getAllRisks', []);

  const [searchQuery, setSearchQuery] = useState('');

  // Get selected risks based on the value prop
  const selectedRisks = availableRisks?.data?.filter((risk: Risk) => 
    value.includes(risk.code)
  ) || [];

  const handleAddRisk = (risk: Risk): void => {
    const exists = value.includes(risk.code);
    if (!exists) {
      onChange([...value, risk.code]);
    }
    setSearchQuery('');
  };

  const handleDeleteRisk = (riskCode: string): void => {
    onChange(value.filter(code => code !== riskCode));
  };

  // فلترة المخاطر حسب البحث
  const filteredRisks = availableRisks?.data?.filter((risk: Risk) => {
    const query = searchQuery.toLowerCase();
    return (
      risk.code.toLowerCase().includes(query) ||
      risk.riskTitle.toLowerCase().includes(query)
    );
  });

  const getSeverityColor = (severity: string): string => {
    switch (severity) {
      case 'high':
        return 'bg-red-100 text-red-700';
      case 'medium':
        return 'bg-yellow-100 text-yellow-700';
      case 'low':
        return 'bg-green-100 text-green-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="w-full border-2 border-border-strong rounded-lg p-5">
        <h2 className="text-lg flex"> <TiAttachment className="w-5 h-5 text-primary" /> Linked Risks</h2>

      {selectedRisks.length > 0 && (
        <div className="space-y-3 mb-4">
          {selectedRisks.map((risk: Risk) => (
            <div
              key={risk.code}
              className="flex items-center justify-between p-4 border-2 border-border-strong rounded-lg"
            >
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold ">{risk.code}</span>
                  <span className={`px-2 py-0.5 text-xs font-medium rounded ${getSeverityColor(risk.riskLevel)}`}>
                    {risk.riskLevel}
                  </span>
                </div>
                <p className="text-sm mb-1">{risk.riskTitle}</p>
                <p className="text-xs ">Current Risk Score: {risk.riskScore}</p>
              </div>
              <button
                type="button"
                onClick={() => handleDeleteRisk(risk.code)}
                className="p-2 hover:text-danger hover:bg-danger/20 rounded transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

      <SimpleModal
        className='w-full p-4 border-2 border-dashed rounded-lg transition-all flex items-center justify-center gap-2'
        buttonName="+ Add Linked Risks"
      >
        {isLoading && <Spinner />}
        {filteredRisks?.length === 0 ? (
          <div className="text-center py-12">
            <Search className="w-12 h-12 mx-auto mb-3 text-gray-300" />
            <p className="font-medium">No risks found</p>
            <p className="text-sm mt-1">Try adjusting your search</p>
          </div>
        ) : (
          filteredRisks?.map((risk: Risk) => {
            const isAlreadyLinked = value.includes(risk.code);
            return (
              <button
                key={risk.code}
                type="button"
                onClick={() => handleAddRisk(risk)}
                disabled={isAlreadyLinked}
                className={`w-full text-left p-4 rounded-lg border transition-all ${
                  isAlreadyLinked
                    ? 'bg-bg-2 border-border-muted opacity-60 cursor-not-allowed'
                    : 'bg-bg-0 border-border-muted hover:border-primary hover:shadow-md hover:-translate-y-0.5'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm font-semibold text-gray-900">{risk.code}</span>
                  <span className={`px-2 py-0.5 text-xs font-medium rounded ${getSeverityColor(risk.riskLevel)}`}>
                    {risk.riskLevel}
                  </span>
                  {isAlreadyLinked && (
                    <span className="text-xs text-primary ml-auto flex items-center gap-1">
                      <Check className="w-4 h-4" /> Already linked
                    </span>
                  )}
                </div>
                <p className="text-sm mb-1">{risk.riskTitle}</p>
                <p className="text-xs">Risk Score: {risk.riskScore}</p>
              </button>
            );
          })
        )}
      </SimpleModal>
    </div>
  );
};

export default LinkedRisksList;