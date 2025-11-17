import Requests from '@/lib/api';
import { CheckCircle, FileText } from 'lucide-react';
import { useState } from 'react';
import FileDropzone from '../dragDrop/drag-drop-component';
import { Button } from '../ui/button';
import ControlDesignAndEffectiveness from './ControlDesignAndEffectiveness';
import CreateControl from './CreateControl';
import ImplementationProgress from './ImplementationProgress';
import LinkedRisksList from './LinkedRisksList';

const ControlEffectivenessAssessment = () => {

  const [isLoading,setIsLoading] = useState(false);

  const [controlStrategy, setControlStrategy] = useState({
    name: '',
    description: '',
    category: '',
    type: '',
    owner: '',
  });

  const [linkedRisksValues, setLinkedRisksValues] = useState<string[]>([]);
  

  const [design, setDesign] = useState('adequate');
  const [operatingEffectiveness, setOperatingEffectiveness] = useState(3);
  

  const [implementation, setImplementation] = useState({
    implementationProgress: 75,
    implementationStartDate: "",
    implementationEndDate: ""
  });


  const handleImplementationChange = (field: string, value: string | number) => {
    setImplementation((prev) => ({
      ...prev,
      [field]: value,
    }));
  }


  const handleControlStrategy = (field: string, value: string | number) => {
    setControlStrategy((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const createControl = async () => {

    const data = {
      name: controlStrategy.name,
      description: controlStrategy.description,
      category: controlStrategy.category,
      type: controlStrategy.type,
      owner: controlStrategy.owner,
      design: design,
      objectives: "", // (no state provided)
      risks: linkedRisksValues,
      frequency: "", // (no state provided)
      method: "", // (no state provided)
      procedure: "", // (no state provided)
      implementationProgress: implementation.implementationProgress,
      implementationStartDate: implementation.implementationStartDate,
      implementationEndDate: implementation.implementationEndDate,
      testFrequency: "", // (no state provided)
      testMethod: "", // (no state provided)
      testProcedure: "", // (no state provided)
      testResult: "", // (no state provided)
      lastTestDate: "", // (no state provided)
      nextTestDate: "", // (no state provided)
      reviewFrequency: "", // (no state provided)
      reviewProcedure: "", // (no state provided)
      reviewResult: "", // (no state provided)
      lastReviewDate: "", // (no state provided)
      nextReviewDate: "", // (no state provided)
      status: "", // (no state provided)
      reviewer: "", // (no state provided)
      approver: "", // (no state provided)
    }
    
    setIsLoading(true);
    const res = await Requests.Audit.createMitigationStrategy(data);
    console.log("🚀 ~ createControl ~ res:", res)
    setIsLoading(false);

  }

  return (
    <div className="space-y-6 w-full border-border-muted border-2 p-3 rounded-xl">
      {/* Control Header Section */}
      <CreateControl controlStrategy={controlStrategy} setControlStrategy={handleControlStrategy} />


      {/* Linked Risks Section */}
      <LinkedRisksList value={linkedRisksValues}
        onChange={setLinkedRisksValues} />


      {/* Control Design & Operating Effectiveness */}
      <ControlDesignAndEffectiveness
        designRating={design}
        onDesignRatingChange={setDesign}
        operatingEffectiveness={operatingEffectiveness}
        onOperatingEffectivenessChange={setOperatingEffectiveness}
      />


      {/* Implementation Progress Section */}
      <ImplementationProgress
        implementationProgress={implementation.implementationProgress}
        implementationStartDate={implementation.implementationStartDate}
        implementationEndDate={implementation.implementationEndDate}
        setImplementationField={handleImplementationChange}

       />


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
        </div>
      </div>

      {/* Action Buttons */}
        <div className='flex items-center justify-end w-full gap-3'>
          <Button
          disabled={isLoading}
            onClick={createControl}
            className="bg-primary text-white px-6 py-2 rounded-lg flex items-center gap-2 transition-colors shadow-sm"
          >
            <CheckCircle className="w-4 h-4" />
            Create Control
          </Button>

        </div>
    </div>
  );
};

export default ControlEffectivenessAssessment;