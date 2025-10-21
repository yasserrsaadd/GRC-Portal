import { AlertTriangle, CheckCircle, ChevronDown, ChevronUp, ExternalLink, FileText, Link2, Plus, Shield, Trash2, Upload } from 'lucide-react';
import { useState } from 'react';

const ControlEffectivenessAssessment = () => {
  const [designRating, setDesignRating] = useState('adequate');
  const [operatingEffectiveness, setOperatingEffectiveness] = useState(3);
  const [implementationProgress, setImplementationProgress] = useState(75);
  const [expandedSection, setExpandedSection] = useState({ evidence: true, risks: true });
  const [isNewControl, setIsNewControl] = useState(false);
  const [controlName, setControlName] = useState('Renewable Energy Transition');
  const [controlDescription, setControlDescription] = useState('Implement renewable energy sources to reduce carbon emissions');
  const [controlCategory, setControlCategory] = useState('environmental');
  const [controlType, setControlType] = useState('preventive');
  const [controlOwner, setControlOwner] = useState('Sarah Lee');

  const linkedRisks = [
    { id: 'IM057', name: 'Carbon Emission Reporting Inaccuracy', currentRisk: 12, level: 'High' },
    { id: 'IM023', name: 'Renewable Energy Supply Disruption', currentRisk: 8, level: 'Medium' }
  ];

  const handleCancelNewControl = () => {
    setIsNewControl(false);
  };

  const handleCreateControl = () => {
    setIsNewControl(false);
    // Handle control creation logic here
  };

  return (
    <div className="space-y-6 w-full">
      {isNewControl && (
        <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-blue-600" />
            <p className="text-sm text-blue-800 font-medium">
              Creating New Control - Fill in all required fields below
            </p>
          </div>
          <button 
            onClick={handleCancelNewControl}
            className="text-blue-600 hover:text-blue-800 text-sm font-medium"
          >
            Cancel
          </button>
        </div>
      )}

      {/* Control Header Section */}
      <div className="border border-border-strong rounded-lg p-5 w-full">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Shield className="w-5 h-5 text-teal-600" />
              <span className="text-xs text-gray-500">Control Strategy:</span>
            </div>
            {isNewControl ? (
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Control Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={controlName}
                    onChange={(e) => setControlName(e.target.value)}
                    placeholder="e.g., Renewable Energy Transition Program"
                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 text-lg font-bold focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={controlDescription}
                    onChange={(e) => setControlDescription(e.target.value)}
                    placeholder="Describe the control strategy and how it mitigates risks..."
                    rows={2}
                    className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500 resize-none"
                  />
                </div>
              </div>
            ) : (
              <>
                <h2 className="text-xl font-bold text-gray-800">{controlName}</h2>
                <p className="text-sm text-gray-600 mt-1">{controlDescription}</p>
              </>
            )}
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-500">Control ID</div>
            <div className="text-lg font-bold text-gray-800">
              {isNewControl ? 'NEW' : 'CS-E001'}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-blue-50 border border-blue-200 rounded p-3">
            <div className="text-xs text-gray-600 mb-1">Control Type</div>
            {isNewControl ? (
              <select
                value={controlType}
                onChange={(e) => setControlType(e.target.value)}
                className="w-full text-sm font-semibold text-gray-800 bg-transparent border-none p-0 focus:ring-0"
              >
                <option value="">Select type...</option>
                <option value="preventive">Preventive</option>
                <option value="detective">Detective</option>
                <option value="corrective">Corrective</option>
                <option value="directive">Directive</option>
              </select>
            ) : (
              <div className="text-sm font-semibold text-gray-800">Preventive</div>
            )}
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded p-3">
            <div className="text-xs text-gray-600 mb-1">Category</div>
            {isNewControl ? (
              <select
                value={controlCategory}
                onChange={(e) => setControlCategory(e.target.value)}
                className="w-full text-sm font-semibold text-gray-800 bg-transparent border-none p-0 focus:ring-0"
              >
                <option value="">Select category...</option>
                <option value="strategic">Strategic</option>
                <option value="operational">Operational</option>
                <option value="financial">Financial</option>
                <option value="compliance">Compliance</option>
                <option value="it">IT & Cybersecurity</option>
                <option value="reputational">Reputational</option>
                <option value="environmental">Environmental</option>
              </select>
            ) : (
              <div className="text-sm font-semibold text-gray-800">Environmental</div>
            )}
          </div>
          <div className="bg-green-50 border border-green-200 rounded p-3">
            <div className="text-xs text-gray-600 mb-1">Control Owner</div>
            {isNewControl ? (
              <input
                type="text"
                value={controlOwner}
                onChange={(e) => setControlOwner(e.target.value)}
                placeholder="Owner name..."
                className="w-full text-sm font-semibold text-gray-800 bg-transparent border-none p-0 focus:ring-0"
              />
            ) : (
              <div className="text-sm font-semibold text-gray-800">{controlOwner}</div>
            )}
          </div>
        </div>
      </div>

      {/* Linked Risks Section */}
      <div className="border border-border-strong rounded-lg">
        <button
          onClick={() => setExpandedSection({ ...expandedSection, risks: !expandedSection.risks })}
          className="w-full flex items-center justify-between p-5 hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-center gap-2">
            <Link2 className="w-5 h-5 text-teal-600" />
            <h3 className="font-semibold text-gray-800">Linked Risks</h3>
            <span className="text-xs bg-teal-100 text-teal-700 px-2 py-1 rounded-full font-medium">
              {linkedRisks.length} risks
            </span>
          </div>
          {expandedSection.risks ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
        </button>

        {expandedSection.risks && (
          <div className="p-5 border-t">
            <div className="space-y-3 mb-4">
              {linkedRisks.map(risk => (
                <div key={risk.id} className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg p-4 hover:border-teal-300 transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-bold text-gray-800">{risk.id}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                        risk.level === 'High' ? 'bg-orange-100 text-orange-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {risk.level}
                      </span>
                    </div>
                    <p className="text-sm text-gray-700">{risk.name}</p>
                    <div className="mt-2 text-xs text-gray-500">
                      Current Risk Score: <span className="font-semibold text-gray-700">{risk.currentRisk}</span>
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
        )}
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
            <label className="block text-sm font-medium text-gray-700">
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Implementation Date</label>
              <input
                type="date"
                defaultValue="2025-01-15"
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Target Completion</label>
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
          className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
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