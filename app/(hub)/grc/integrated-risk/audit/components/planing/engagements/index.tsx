import { EngagementsHeader } from "./EngagementsHeader";
import { EngagementsPagination } from "./EngagementsPagination";
// import { EngagementsTable } from "./EngagementsTable";


export default function Engagements() {
  return (
    <div className="p-6 bg-color-page border rounded-lg shadow-sm">
      <EngagementsHeader />
      {/* <EngagementsTable /> */}
      <EngagementsPagination />
    </div>
  );
}
