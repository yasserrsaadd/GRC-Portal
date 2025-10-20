import { FaCheck } from "react-icons/fa";

export default function EsgRolesResponsibilitiesGuide() {
  return (
    <div className="mx-auto max-w-[1200px] p-4">
      <h1 className="text-3xl font-bold mb-6">
        ESG Risk Universe and Governance: Roles & Responsibilities User
        Guide
      </h1>

      {/* Overview Section */}
      <div className="space-y-6">
        <div>
          <p className="text-lg mb-2">
            <b>Overview</b>
          </p>
          <p className="text-muted-foreground">
            Outlines the roles and duties of different organizational
            units in managing ESG risks.
          </p>
        </div>

        {/* Page Structure Section */}
        <div className="mt-6">
          <p className="text-lg mb-2">
            <b>Page Structure</b>
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <p className="font-bold">Responsibility Matrix:</p>
              <ul className="list-[circle] pl-6 space-y-2 mt-2">
                <li>
                  <p className="font-normal">
                    Columns: Same as Assessment Matrix (Board of
                    Directors, C-Suite, Risk Management Team,
                    ESG Committee, Department Heads).
                  </p>
                </li>
                <li>
                  <p className="font-normal">
                    Rows: Key Activities (Strategy Approval,
                    Risk Identification, Risk Assessment,
                    Mitigation Strategy, Monitoring &
                    Reporting).
                  </p>
                </li>
                <li>
                  <p className="font-normal">
                    Cells: Detailed descriptions or tasks
                    assigned to each role (to be populated).
                  </p>
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* Interacting with the Page Section */}
        <div className="mt-6">
          <p className="text-lg mb-2">
            <b>Interacting with the Roles & Responsibilities Page</b>
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <p className="font-bold">Define Roles:</p>
              <p className="text-sm">
                Input specific duties or tasks for each
                role-activity pair (e.g., "C-Suite oversees Risk
                Assessment implementation").
              </p>
            </li>
            <li>
              <p className="font-bold">Edit Responsibilities:</p>
              <p className="text-sm">
                Update roles as organizational structures or
                priorities change.
              </p>
            </li>
            <li>
              <p className="font-bold">Align with Matrix:</p>
              <p className="text-sm">
                Ensure consistency with the Assessment Matrix
                assignments.
              </p>
            </li>
            <li>
              <p className="font-bold">Configure Data:</p>
              <p className="text-sm">
                Use the Configure Data button to modify the matrix
                layout or content.
              </p>
            </li>
          </ul>
        </div>

        {/* Understanding Progress Section */}
        <div className="mt-6">
          <p className="text-lg mb-2">
            <b>Understanding Your Progress</b>
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <p className="font-bold">Roles Overview:</p>
              <ul className="list-disc pl-6 space-y-2 mt-2">
                <li>
                  <p className="font-bold">Accountability:</p>
                  <p className="text-sm">
                    Clearly delineates who is responsible for
                    each ESG task.
                  </p>
                </li>
                <li>
                  <p className="font-bold">Collaboration:</p>
                  <p className="text-sm">
                    Encourages coordination across different
                    organizational levels.
                  </p>
                </li>
                <li>
                  <p className="font-bold">Flexibility:</p>
                  <p className="text-sm">
                    Allows adjustments to reflect current
                    governance needs.
                  </p>
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* Next Steps Section */}
        <div className="mt-6">
          <p className="text-lg mb-2">
            <b>Next Steps</b>
          </p>
          <ol className="list-decimal pl-6 space-y-2">
            <li>
              <p>
                Populate the matrix with specific responsibilities
                for each role.
              </p>
            </li>
            <li>
              <p>
                Cross-check with the Assessment Matrix to ensure
                alignment.
              </p>
            </li>
            <li>
              <p>
                Regularly review and update roles to reflect changes
                in ESG priorities.
              </p>
            </li>
          </ol>
        </div>

        {/* Tip Section */}
        <div className="shadow-sm p-4 rounded-md mt-8 border bg-card text-card-foreground">
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-primary">
              <FaCheck size="1.2rem" />
            </div>
            <p className="font-medium">
              Engage all stakeholders to clarify and agree on
              responsibilities!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
