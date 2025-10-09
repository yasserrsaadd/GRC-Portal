import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import UploadEvidence from '../../common/UploadEvidence';

function Criterion({ criterion }: any) {
  const { question, subCriteria, evidenceRequired, regulatoryReference, status, level, owner } =
    criterion;
  return (
    <tr>
      <td className="p-4">
        <div className="max-w-[400px]">
          <h5 className="font-semibold text-[16px]">{question}</h5>

          <div className="mt-3 flex flex-col">
            <p className="font-semibold text-[13px]">Sub-criteria: </p>
            <span className="text-[12px]">{subCriteria}</span>
            <p className="font-semibold text-[13px]">Evidence required:</p>
            <span className="text-[12px]">{evidenceRequired}</span>
            <p className="font-semibold text-[13px]">Regulatory reference:</p>
            <span className="text-[12px]">{regulatoryReference}</span>
          </div>
        </div>
      </td>
      <td className="p-4">
        {status.map((stat: any, i: number) => (
          <p
            key={i}
            className={`rounded-full text-center py-1 ${
              stat === 'Medium Risk'
                ? 'bg-[#F8CB5D59] text-[#9F651D]'
                : stat === 'High'
                  ? 'bg-[#007AFF26] text-[#007AFF]'
                  : ''
            } mt-2`}
          >
            {stat}
          </p>
        ))}
      </td>
      <td className="p-4">
        <Select>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select Level" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {level.map((level: any, i: number) => (
                <SelectItem key={i} value={level}>
                  {level}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </td>
      <td className="p-4">
        <div className="mb-4">
          <UploadEvidence />
        </div>

        <Input placeholder="Enter action items or notes" />
      </td>
      <td className="p-4">
        <Select>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Assign owner" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {owner.map((item: any, i: number) => (
                <SelectItem key={i} value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </td>
    </tr>
  );
}

export default Criterion;
