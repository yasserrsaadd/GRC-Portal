import useFetch from "@/hooks/useFetch";
import { Shield } from "lucide-react";
import GlobalSelect from "../globalSelect/GlobalSelect";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Textarea } from "../ui/textarea";


type Owner = {
  id: string;
  name: string;
};

interface CreateControlProps {
  controlStrategy: {
    name: string;
    description: string;
    category: string;
    type: string;
    owner: string;
  };
  setControlStrategy: (field: string, value: string | number) => void;
}



const CreateControl = ({
  controlStrategy,
  setControlStrategy,
}: CreateControlProps) => {
  const { name, description, category, type, owner } = controlStrategy;

  const {data: owners,isLoading} = useFetch('Audit', 'generalGet', ['suggestions/users'], []);
  // console.log("🚀 ~ CreateControl ~ risks:", risks)


  return (
    <div className="border border-border-strong rounded-lg p-5 w-full">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-5 h-5 text-primary" />
            <span className="text-xs">Control Strategy:</span>
          </div>
          <div className="space-y-1">
            <Label className="block text-sm font-semibold">
              Name <span className="text-danger">*</span>
            </Label>
            <Input
              type="text"
              value={name}
              onChange={(e) => setControlStrategy("name", e.target.value)}
              placeholder="e.g., Renewable Energy Transition Program"
            />
            <div>
              <Label className="block text-sm font-semibold mb-1">
                Description <span className="text-danger">*</span>
              </Label>
              <Textarea
                className="w-full rounded px-3 py-2 min-h-[54px] resize-vertical text-xs"
                value={description}
                onChange={(e) => setControlStrategy("description", e.target.value)}
                placeholder="Describe the control strategy and how it mitigates risks..."
                rows={2}
              />
            </div>
          </div>
        </div>
        <div className="text-right flex flex-col justify-end">
          <div className="text-xs ">Control ID</div>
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
            value={type}
            onChange={(val) => setControlStrategy("type", val)}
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
            value={category}
            onChange={(val) => setControlStrategy("category", val)}
          />
        </div>
        <div className="rounded flex flex-col justify-end">
          <GlobalSelect
            label="Control Owner"
            placeholder="Select owner..."
            items={owners ? owners?.map((o:Owner) => ({ itemName: o.name, value: o.id })) : []}
            value={owner}
            onChange={(val) => setControlStrategy("owner", val)}
            disabled={isLoading}
            loading={isLoading}
          />
        </div>
      </div>
    </div>
  );
};

export default CreateControl