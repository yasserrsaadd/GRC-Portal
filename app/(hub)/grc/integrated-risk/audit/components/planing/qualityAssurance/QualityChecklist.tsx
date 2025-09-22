import ChecklistItem from "./ChecklistItem";

const checklistData = [
  "Risk assessment methodology documented",
  "Stakeholder consultation completed",
  "Resource capacity validated",
  "IIA Standards alignment verified",
  "Audit universe coverage reviewed",
  "Audit Committee approval pending",
  "Board presentation scheduled",
];

export default function QualityChecklist() {
  return (
    <div className="bg-color-primary rounded-md p-3 mt-3">
      <p className="text-sm font-medium mb-2">Quality Control Checklist</p>
      <div className="flex flex-col gap-2">
        {checklistData.map((item, idx) => (
          <ChecklistItem key={idx} label={item} />
        ))}
      </div>
    </div>
  );
}
