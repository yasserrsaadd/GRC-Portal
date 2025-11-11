import Requests from "@/lib/api";
import { Shield } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { Input } from "../common";
import GlobalSelect from "../globalSelect/GlobalSelect";
import { Textarea } from "../ui/textarea";


type Owner = {
  id: string;
  name: string;
};


const CreateControl = () => {

  const [isNewControl, setIsNewControl] = useState(false);
  const [controlName, setControlName] = useState('Renewable Energy Transition');
  const [controlDescription, setControlDescription] = useState('Implement renewable energy sources to reduce carbon emissions');
  const [controlCategory, setControlCategory] = useState('environmental');
  const [controlType, setControlType] = useState('preventive');
  const [controlOwner, setControlOwner] = useState('Sarah Lee');


  const [owners, setOwners] = useState<Owner[]>([]);
  const [loading, setLoading] = useState(false);

  const getAllOwners = useCallback(async () => {
    setLoading(true);
    try {
      const response = await Requests.Audit.generalGet("/suggestions/users");
      setOwners(response || []);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    getAllOwners();
  }, [getAllOwners]);


  return (
    <div className="border border-border-strong rounded-lg p-5 w-full">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-5 h-5 text-primary" />
            <span className="text-xs">Control Strategy:</span>
          </div>
          <div className="space-y-3">
            <Input
              label='Name'
              type="text"
              value={controlName}
              onChange={(e) => setControlName(e.target.value)}
              placeholder="e.g., Renewable Energy Transition Program"
            />
            <div>
              <label className="block text-sm font-semibold mb-2">
                Description <span className="text-red-500">*</span>
              </label>
              <Textarea
                className="w-full rounded px-3 py-2 min-h-[54px] resize-vertical text-xs"
                value={controlDescription}
                onChange={(e) => setControlDescription(e.target.value)}
                placeholder="Describe the control strategy and how it mitigates risks..."
                rows={2}
              />
            </div>
          </div>
        </div>
        <div className="text-right flex flex-col justify-end">
          <div className="text-xs ">Control ID</div>
          <div className="text-lg font-bold ">
            {isNewControl ? 'NEW' : 'CS-E001'}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded flex flex-col justify-end">
          <GlobalSelect
            label="Control Type"
            placeholder="Select type..."
            items={[
              { itemName: 'Preventive', value: 'preventive' },
              { itemName: 'Detective', value: 'detective' },
              { itemName: 'Corrective', value: 'corrective' },
              { itemName: 'Directive', value: 'directive' },
            ]}
            value={controlType}
            onChange={(val) => setControlType(val)}
          />
        </div>
        <div className="rounded flex flex-col justify-end">
          <GlobalSelect
            label={'Category'}
            placeholder="Select category..."
            items={[
              { itemName: 'Strategic', value: 'strategic' },
              { itemName: 'Operational', value: 'operational' },
              { itemName: 'Financial', value: 'financial' },
              { itemName: 'Compliance', value: 'compliance' },
              { itemName: 'IT & Cybersecurity', value: 'it' },
              { itemName: 'Reputational', value: 'reputational' },
              { itemName: 'Environmental', value: 'environmental' },
            ]}
            value={controlCategory}
            onChange={(val) => setControlCategory(val)}
          />
        </div>
        <div className="rounded flex flex-col justify-end">
          <GlobalSelect
            label="Control Owner"
            placeholder="Select owner..."
            items={owners.map(o => ({ itemName: o.name, value: o.id }))}
            value={controlOwner}
            onChange={(val) => setControlOwner(val)}
            disabled={loading}
          />
        </div>
      </div>
    </div>
  )
}

export default CreateControl