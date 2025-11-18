import { useAlert } from '@/context/alert-context';
import Requests from '@/lib/api';
import { CheckCircle, FileText } from 'lucide-react';
import { useState } from 'react';
import FileDropzone from '../dragDrop/drag-drop-component';
import { Button } from '../ui/button';
import ControlDesignAndEffectiveness from './ControlDesignAndEffectiveness';
import CreateControl from './CreateControl';
import ImplementationProgress from './ImplementationProgress';
import LinkedRisksList from './LinkedRisksList';

interface CreateResponse {
  success: boolean;
  data: any;
  message?: string;
}

const ControlEffectivenessAssessment = () => {

  const {addAlert} = useAlert()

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
    implementationProgress: 0,
    implementationStartDate: "",
    implementationEndDate: ""
  });

  const [attachment, setAttachment] = useState<File | File[] | null>(null);
  console.log("🚀 ~ ControlEffectivenessAssessment ~ attachment:", attachment)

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

    const formData = new FormData();
    formData.append('name', controlStrategy.name);
    formData.append('description', controlStrategy.description);
    formData.append('category', controlStrategy.category);
    formData.append('type', controlStrategy.type);
    formData.append('owner', controlStrategy.owner);
    formData.append('design', design);
    formData.append('risks', JSON.stringify(linkedRisksValues));
    formData.append('implementationProgress', String(implementation.implementationProgress));
    formData.append('implementationStartDate', implementation.implementationStartDate);
    formData.append('implementationEndDate', implementation.implementationEndDate);

    // Assuming you have an 'attachment' state or prop that may be a File or an array of Files
    if (attachment) {
      if (Array.isArray(attachment)) {
        attachment.forEach((file, idx) => {
          formData.append('attachments', file);
        });
      } else {
        formData.append('attachments', attachment);
      }
    }
    
    setIsLoading(true);
    const res = await Requests.Audit.createMitigationStrategy(formData) as CreateResponse;
    if(res.success){
      addAlert({type: 'success', description: 'Control created successfully',duration: 5000});
    }else {
      addAlert({type: 'error', description: 'Error creating control',duration: 5000});
    }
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
      <div className="border-2 border-border-strong rounded-lg">
        <div
          className="w-full flex items-center justify-between p-5 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary" />
            <h3 className="">Evidence Attachments</h3>
            <span className="text-xs">(Optional)</span>
          </div>
        </div>
        <div className="p-5">
          <FileDropzone onFilesSelected={ (f)=> setAttachment(f) } />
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