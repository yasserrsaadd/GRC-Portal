import { CheckCircle, ChevronDown, ChevronUp, ExternalLink, FileText, Link2, Plus, Shield, Trash2, Upload } from 'lucide-react';
import { useState } from 'react';
import CreateControl from './CreateControl';

const ControlEffectivenessAssessment = () => {
  const [designRating, setDesignRating] = useState('adequate');
  const [operatingEffectiveness, setOperatingEffectiveness] = useState(3);
  const [implementationProgress, setImplementationProgress] = useState(75);
  const [expandedSection, setExpandedSection] = useState({ evidence: true, risks: true });
  const [isNewControl, setIsNewControl] = useState(false);
  const linkedRisks = [
    { id: 'IM057', name: 'Carbon Emission Reporting Inaccuracy', currentRisk: 12, level: 'High' },
    { id: 'IM023', name: 'Renewable Energy Supply Disruption', currentRisk: 8, level: 'Medium' }
  ];

  const handleCancelNewControl = () => {
    setIsNewControl(false);
  };

  const handleCreateControl = () => {
    setIsNewControl(false);
  };

  return (
    <div className="space-y-6 w-full border-border-muted border-2 p-3 rounded-xl">
      {/* Control Header Section */}
    <CreateControl />
      {/* Linked Risks Section */}
      <div className="border border-border-strong rounded-lg">
        <div
          onClick={() => setExpandedSection({ ...expandedSection, risks: !expandedSection.risks })}
          className="w-full flex items-center justify-between p-5 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Link2 className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">Linked Risks</h3>
          </div>
        </div>
          <div className="p-5">
            <div className="space-y-3 mb-4">
              {linkedRisks.map(risk => (
                <div key={risk.id} className="flex items-center justify-between border border-border-muted rounded-lg p-4 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-bold text-gray-800">{risk.id}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        risk.level === 'High' ? 'bg-orange-100 text-orange-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {risk.level}
                      </span>
                    </div>
                    <p className="text-sm ">{risk.name}</p>
                    <div className="mt-2 text-xs text-gray-500">
                      Current Risk Score: <span className="font-semibold ">{risk.currentRisk}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    <button className="p-2 text-teal-600 hover:bg-teal-50 rounded-lg transition-colors" title="View Risk Details">
                      <ExternalLink className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Unlink Risk">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-sm text-gray-600 hover:border-teal-500 hover:text-teal-600 hover:bg-teal-50 transition-colors flex items-center justify-center gap-2 font-medium">
              <Plus className="w-4 h-4" />
              Link Additional Risks
            </button>
          </div>

      </div>

      {/* Control Design & Operating Effectiveness */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="border border-border-strong rounded-lg p-5">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-teal-600" />
            Control Design
          </h3>
          
          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer p-3 border-2 rounded-lg transition-colors hover:bg-gray-50"
              style={{ borderColor: designRating === 'adequate' ? '#0d9488' : '#e5e7eb' }}>
              <input
                type="radio"
                name="design"
                value="adequate"
                checked={designRating === 'adequate'}
                onChange={(e) => setDesignRating(e.target.value)}
                className="w-4 h-4 text-teal-600"
              />
              <div>
                <div className="font-medium text-gray-800">Adequate</div>
                <div className="text-xs text-gray-600">Control is properly designed to mitigate risk</div>
              </div>
            </label>

            <label className="flex items-center gap-3 cursor-pointer p-3 border-2 rounded-lg transition-colors hover:bg-gray-50"
              style={{ borderColor: designRating === 'inadequate' ? '#ef4444' : '#e5e7eb' }}>
              <input
                type="radio"
                name="design"
                value="inadequate"
                checked={designRating === 'inadequate'}
                onChange={(e) => setDesignRating(e.target.value)}
                className="w-4 h-4 text-red-600"
              />
              <div>
                <div className="font-medium text-gray-800">Inadequate</div>
                <div className="text-xs text-gray-600">Control design has gaps or weaknesses</div>
              </div>
            </label>
          </div>
        </div>

        <div className="border border-border-strong rounded-lg p-5">
          <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-teal-600" />
            Operating Effectiveness
          </h3>

          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Current Rating:</span>
              <span className="text-2xl font-bold text-teal-600">{operatingEffectiveness} / 5</span>
            </div>

            <input
              type="range"
              min="1"
              max="5"
              value={operatingEffectiveness}
              onChange={(e) => setOperatingEffectiveness(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
            />

            <div className="flex justify-between text-xs text-gray-600">
              <span className="text-center">1<br/>Ineffective</span>
              <span className="text-center">2<br/>Weak</span>
              <span className="text-center">3<br/>Moderate</span>
              <span className="text-center">4<br/>Strong</span>
              <span className="text-center">5<br/>Highly<br/>Effective</span>
            </div>
          </div>
        </div>
      </div>

      {/* Implementation Progress Section */}
      <div className="border border-border-strong rounded-lg p-5">
        <h3 className="font-semibold text-gray-800 mb-4">Implementation Progress</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">Adjust progress using the donut chart:</span>
            <span className="text-2xl font-bold text-teal-600">{implementationProgress}%</span>
          </div>

          <div className="flex items-center justify-center py-6">
            <div className="relative w-48 h-48">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="12"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="#0d9488"
                  strokeWidth="12"
                  strokeDasharray={`${implementationProgress * 2.513} ${251.3 - implementationProgress * 2.513}`}
                  strokeLinecap="round"
                  className="transition-all duration-300"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-4xl font-bold text-gray-800">{implementationProgress}%</div>
                <div className="text-xs text-gray-500 mt-1">Complete</div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium ">
              Adjust Progress:
            </label>
            <input
              type="range"
              min="0"
              max="100"
              value={implementationProgress}
              onChange={(e) => setImplementationProgress(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-teal-600"
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>0% - Not Started</span>
              <span>50% - In Progress</span>
              <span>100% - Complete</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-sm font-medium  mb-1">Implementation Date</label>
              <input
                type="date"
                defaultValue="2025-01-15"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium  mb-1">Target Completion</label>
              <input
                type="date"
                defaultValue="2025-12-31"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Evidence Attachments Section */}
      <div className="border border-border-strong rounded-lg">
        <button
          onClick={() => setExpandedSection({ ...expandedSection, evidence: !expandedSection.evidence })}
          className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-teal-600" />
            <h3 className="font-semibold text-gray-800">Evidence Attachments</h3>
            <span className="text-xs text-gray-500">(Optional)</span>
          </div>
          {expandedSection.evidence ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
        </button>

        {expandedSection.evidence && (
          <div className="p-5 border-t">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center mb-4 hover:border-teal-400 hover:bg-teal-50 transition-colors cursor-pointer">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600 mb-2">Click to upload or drag and drop</p>
              <div className="flex justify-center gap-2">
                <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">PDF</span>
                <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">DOCX</span>
                <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">TXT</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between bg-gray-50 border rounded p-3">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-gray-600" />
                  <div>
                    <div className="text-sm font-medium text-gray-800">renewable-energy-policy.pdf</div>
                    <div className="text-xs text-gray-500">Uploaded 2 days ago</div>
                  </div>
                </div>
                <button className="text-red-600 hover:text-red-700 p-2 hover:bg-red-50 rounded transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-3">
        <button 
          onClick={handleCancelNewControl}
          className="px-6 py-2 border border-gray-300  rounded-lg hover:bg-gray-50 transition-colors"
        >
          Cancel
        </button>
        <button className="px-6 py-2 border border-teal-600 text-teal-600 rounded-lg hover:bg-teal-50 transition-colors">
          Save as Draft
        </button>
        <button 
          onClick={handleCreateControl}
          className="px-6 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 flex items-center gap-2 transition-colors shadow-sm"
        >
          <CheckCircle className="w-4 h-4" />
          {isNewControl ? 'Create Control' : 'Submit'}
        </button>
      </div>
    </div>
  );
};

export default ControlEffectivenessAssessment;