import { Copy, Edit2, Eye, Filter, MoreVertical, Plus, Search, Trash2 } from 'lucide-react';
import { useState } from 'react';

const MitigationStrategyLibrary = () => {
  const [openMenuId, setOpenMenuId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const controls = [
    { id: 'E00001', name: 'Reduce Carbon Emissions', type: 'Preventive', effectiveness: 4, owner: 'Sarah Lee', risks: 2 },
    { id: 'E00002', name: 'Renewable Energy Transition', type: 'Preventive', effectiveness: 3, owner: 'John Smith', risks: 1 },
    { id: 'S00003', name: 'Labor Rights Compliance', type: 'Detective', effectiveness: 5, owner: 'Jane Doe', risks: 3 },
    { id: 'G00004', name: 'Board Diversity Initiative', type: 'Preventive', effectiveness: 4, owner: 'Michael Chen', risks: 2 },
    { id: 'F00005', name: 'Financial Audit Controls', type: 'Detective', effectiveness: 5, owner: 'Emily Rodriguez', risks: 4 },
    { id: 'IT00006', name: 'Data Encryption Standards', type: 'Preventive', effectiveness: 4, owner: 'David Kim', risks: 3 },
    { id: 'O00007', name: 'Supply Chain Monitoring', type: 'Detective', effectiveness: 3, owner: 'Lisa Wang', risks: 5 },
    { id: 'R00008', name: 'Brand Reputation Management', type: 'Corrective', effectiveness: 4, owner: 'James Brown', risks: 2 }
  ];

  const categories = [
    { label: 'Strategic', color: 'bg-purple-100 text-purple-700 border-purple-300', count: 12 },
    { label: 'Operational', color: 'bg-blue-100 text-blue-700 border-blue-300', count: 24 },
    { label: 'Financial', color: 'bg-green-100 text-green-700 border-green-300', count: 18 },
    { label: 'Compliance', color: 'bg-orange-100 text-orange-700 border-orange-300', count: 15 },
    { label: 'IT & Cybersecurity', color: 'bg-red-100 text-red-700 border-red-300', count: 20 },
    { label: 'Reputational', color: 'bg-pink-100 text-pink-700 border-pink-300', count: 8 },
    { label: 'ESG & Sustainability', color: 'bg-teal-100 text-teal-700 border-teal-300', count: 16 }
  ];

  const handleAddControl = () => {
    // Logic to add new control
    console.log('Add new control');
  };

  const ActionMenu = ({ controlId }) => (
    <div className="relative">
      <button
        onClick={() => setOpenMenuId(openMenuId === controlId ? null : controlId)}
        className="p-1 text-gray-600 hover:text-teal-600 hover:bg-gray-100 rounded transition-colors"
      >
        <MoreVertical className="w-5 h-5" />
      </button>
      
      {openMenuId === controlId && (
        <>
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setOpenMenuId(null)}
          />
          <div className="absolute right-0 top-8 z-20 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-1">
            <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
              <Eye className="w-4 h-4" />
              View Details
            </button>
            <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
              <Edit2 className="w-4 h-4" />
              Edit Control
            </button>
            <button className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-2">
              <Copy className="w-4 h-4" />
              Duplicate
            </button>
            <div className="border-t border-gray-200 my-1"></div>
            <button className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-2">
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );

  const filteredControls = controls.filter(control =>
    control.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    control.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Search and Filter Bar */}
      <div className="bg-white border rounded-lg p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm transition-colors">
            <Filter className="w-4 h-4" />
            Columns
          </button>
          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search controls..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg text-sm w-64 focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
          </div>
        </div>
        <button 
          onClick={handleAddControl}
          className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 text-sm font-medium transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          Add Control
        </button>
      </div>

      {/* Category Filter Buttons */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {categories.map(cat => (
          <button
            key={cat.label}
            className={`p-4 rounded-lg border-2 ${cat.color} font-semibold text-left hover:opacity-80 transition-opacity`}
          >
            <div className="flex items-center justify-between">
              <span>{cat.label}</span>
              <span className="text-sm">({cat.count})</span>
            </div>
          </button>
        ))}
      </div>

      {/* ESG Tags Info Box */}
      <div className="bg-white border rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <span className="text-sm font-medium text-gray-700">Cross-Cutting ESG Tags:</span>
          <div className="flex gap-2">
            <button className="px-3 py-1 text-xs rounded border-2 border-teal-300 bg-teal-50 text-teal-700 font-medium hover:bg-teal-100 transition-colors">
              All Controls
            </button>
            <button className="px-3 py-1 text-xs rounded border border-gray-300 text-gray-600 hover:bg-gray-50 flex items-center gap-1 transition-colors">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              Environmental (E)
            </button>
            <button className="px-3 py-1 text-xs rounded border border-gray-300 text-gray-600 hover:bg-gray-50 flex items-center gap-1 transition-colors">
              <span className="w-2 h-2 rounded-full bg-blue-500"></span>
              Social (S)
            </button>
            <button className="px-3 py-1 text-xs rounded border border-gray-300 text-gray-600 hover:bg-gray-50 flex items-center gap-1 transition-colors">
              <span className="w-2 h-2 rounded-full bg-purple-500"></span>
              Governance (G)
            </button>
          </div>
        </div>
        <div className="text-xs text-gray-500">
          💡 <strong>Hybrid Approach:</strong> ESG appears as both a dedicated category (for pure sustainability controls) and as cross-cutting tags (any control can be tagged E, S, or G)
        </div>
      </div>

      {/* Controls Table */}
      <div className="bg-white border rounded-lg overflow-hidden shadow-sm">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">Control ID</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">Control Strategy</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">Type</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-600">Effectiveness</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">Owner</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-600">Linked Risks</th>
              <th className="px-4 py-3 text-center text-xs font-medium text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredControls.map((control) => (
              <tr key={control.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3 text-sm font-medium text-gray-900">{control.id}</td>
                <td className="px-4 py-3 text-sm text-gray-700">{control.name}</td>
                <td className="px-4 py-3">
                  <span className="inline-flex px-2 py-1 rounded text-xs font-medium bg-purple-100 text-purple-700">
                    {control.type}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <div className="inline-flex items-center gap-1">
                    <span className="text-lg font-bold text-teal-600">{control.effectiveness}</span>
                    <span className="text-xs text-gray-500">/ 5</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-700">{control.owner}</td>
                <td className="px-4 py-3 text-center">
                  <span className="inline-flex px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-700">
                    {control.risks} risks
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-center">
                    <ActionMenu controlId={control.id} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredControls.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">No controls found matching your search.</p>
          </div>
        )}
      </div>

      {/* Summary Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white border rounded-lg p-4">
          <div className="text-xs text-gray-500 mb-1">Total Controls</div>
          <div className="text-2xl font-bold text-gray-800">{controls.length}</div>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <div className="text-xs text-gray-500 mb-1">Avg Effectiveness</div>
          <div className="text-2xl font-bold text-teal-600">
            {(controls.reduce((sum, c) => sum + c.effectiveness, 0) / controls.length).toFixed(1)}
          </div>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <div className="text-xs text-gray-500 mb-1">Total Linked Risks</div>
          <div className="text-2xl font-bold text-orange-600">
            {controls.reduce((sum, c) => sum + c.risks, 0)}
          </div>
        </div>
        <div className="bg-white border rounded-lg p-4">
          <div className="text-xs text-gray-500 mb-1">Highly Effective (4-5)</div>
          <div className="text-2xl font-bold text-green-600">
            {controls.filter(c => c.effectiveness >= 4).length}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MitigationStrategyLibrary;