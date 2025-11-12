import { CheckCircle, FileText } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../common';
import FileDropzone from '../dragDrop/drag-drop-component';
import ControlDesignAndEffectiveness from './ControlDesignAndEffectiveness';
import CreateControl from './CreateControl';
import ImplementationProgress from './ImplementationProgress';
import LinkedRisks from './LinkedRisks';

const ControlEffectivenessAssessment = () => {

  const [implementationProgress, setImplementationProgress] = useState(75);
  const [expandedSection, setExpandedSection] = useState({ evidence: true, risks: true });
  const [isNewControl, setIsNewControl] = useState(false);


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
      <LinkedRisks />


      {/* Control Design & Operating Effectiveness */}
      <ControlDesignAndEffectiveness />

      {/* Implementation Progress Section */}
     <ImplementationProgress />

      {/* Evidence Attachments Section */}
      <div className="border rounded-lg">
        <div
          className="w-full flex items-center justify-between p-5 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            <h3 className="font-semibold">Evidence Attachments</h3>
            <span className="text-xs">(Optional)</span>
          </div>
        </div>
        <div className="p-5">
          <FileDropzone />
          
          {/* <div className="p-5">
            <div className="border-2 border-dashed rounded-lg p-6 text-center mb-4 transition-colors cursor-pointer">
              <Upload className="w-12 h-12 mx-auto mb-2" />
              <p className="text-sm mb-2">Click to upload or drag and drop</p>
              <div className="flex justify-center gap-2">
                <span className="px-2 py-1 rounded text-xs">PDF</span>
                <span className="px-2 py-1 rounded text-xs">DOCX</span>
                <span className="px-2 py-1 rounded text-xs">TXT</span>
              </div>
            </div>

            <div className="space-y-2 bg-bg-4">
              <div className="flex items-center justify-between border rounded p-3">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5" />
                  <div>
                    <div className="text-sm font-medium">renewable-energy-policy.pdf</div>
                    <div className="text-xs">Uploaded 2 days ago</div>
                  </div>
                </div>
                <button className="p-2 rounded transition-colors">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div> */}
      </div>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center justify-between gap-3">
          <Button
            onClick={handleCancelNewControl}
            className="px-6 py-2 rounded-lg transition-colors bg-bg-5"
          >
            Cancel
          </Button>
        <div className='flex items-center gap-3'>
          <Button className="text-primary border-primary px-6 py-2 border rounded-lg transition-colors">
            Save Draft
          </Button>
          <Button
            onClick={handleCreateControl}
            className="bg-primary text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-sm"
          >
            <CheckCircle className="w-4 h-4" />
            Create Control
          </Button>

        </div>
      </div>
    </div>
  );
};

export default ControlEffectivenessAssessment;