
import { FaCheck } from "react-icons/fa";

export default function DoubleMaterialityGuide() {
  return (
    <div className="max-w-[1200px] mx-auto p-5">
      <h1 className="mb-8 text-4xl font-bold">
        Double Materiality Readiness User Guide
      </h1>

      {/* Overview Section */}
      <div className="flex flex-col gap-6">
        <p className="text-lg font-bold">
          Overview
        </p>
        <p className="text-[#757575]">
          Materiality Assessment helps you evaluate the financial and
          societal impacts of ESG (Environmental, Social, Governance)
          factors.
        </p>

        {/* Getting Started Section */}
        <p className="text-lg mt-6 mb-2">
          <b>Getting Started</b>
        </p>
        <ul className="list-disc space-y-2">
          <li>
            <p className="font-bold">Accessing the Readiness Page</p>
            <ul className="list-[circle] space-y-2 ml-6">
              <li>
                <p className="font-normal">
                  Login: Log into the system using your
                  credentials
                </p>
              </li>
              <li>
                <p className="font-normal">
                  Navigate: From the main dashboard, select
                  Materiality Assessment to access the
                  Readiness dashboard.
                </p>
              </li>
            </ul>
          </li>
        </ul>

        {/* Page Structure Section */}
        <p className="text-lg mt-6 mb-2">
          <b>Page Structure</b>
        </p>
        <ul className="list-disc space-y-2">
          <li>
            <p className="font-bold">The Readiness page includes:</p>
            <ul className="list-[circle] space-y-2 ml-6">
              <li>
                <p className="font-normal">
                  Assessment Questions: Questions to evaluate
                  financial and societal impacts.
                </p>
              </li>
              <li>
                <p className="font-normal">
                  Editable Responses: To review and update
                  previous answers.
                </p>
              </li>
              <li>
                <p className="font-normal">
                  Search and Filter: Tools to locate specific
                  topics or filter questions by columns
                  (Evidence, Action Items, Owner and Due
                  Date).
                </p>
              </li>
            </ul>
          </li>
        </ul>

        {/* Interacting with the Readiness Page Section */}
        <p className="text-lg mt-6 mb-2">
          <b>Interacting with the Readiness Page</b>
        </p>
        <ul className="list-disc space-y-2">
          <li>
            <p className="font-bold">Answer Questions:</p>
            <p className="text-sm">
              Respond to questions assessing Double Materiality
              Readiness by selecting:
            </p>
            <ul
              className="list-[lower-alpha] space-y-2 ml-6"
            >
              <li>
                <p className="font-bold">Assessment Levels:</p>
                <ul
                  className="list-decimal space-y-2 ml-6"
                >
                  <li>
                    <p className="font-bold">Not Started</p>
                  </li>
                  <li>
                    <p className="font-bold">Not Applicable</p>
                  </li>
                  <li>
                    <p className="font-bold">Initial Planning</p>
                  </li>
                  <li>
                    <p className="font-bold">In Development</p>
                  </li>
                  <li>
                    <p className="font-bold">
                      Partially Implemented
                    </p>
                  </li>
                  <li>
                    <p className="font-bold">Fully Implemented</p>
                  </li>
                </ul>
              </li>
              <li>
                <p className="font-bold">Priority:</p>
                <ul
                  className="list-decimal space-y-2 ml-6"
                >
                  <li>
                    <p className="font-bold">Top</p>
                  </li>
                  <li>
                    <p className="font-bold">High</p>
                  </li>
                  <li>
                    <p className="font-bold">Medium</p>
                  </li>
                  <li>
                    <p className="font-bold">Low</p>
                  </li>
                </ul>
              </li>
              <li>
                <p className="font-bold">Evidence/Action Item:</p>
                <p className="text-sm">
                  Upload or link supporting documents (e.g.,
                  project plans, vendor agreements) to
                  validate the initiative.
                </p>
              </li>
              <li>
                <p className="font-bold">Owner:</p>
                <p className="text-sm">
                  Assign a responsible individual or team
                  (e.g., &quot;Sustainability Manager,&quot; &quot;Operations
                  Team&quot;).
                </p>
              </li>
              <li>
                <p className="font-bold">Due Date:</p>
                <p className="text-sm">
                  Set a deadline for completion (e.g.,
                  &quot;2025-07-31&quot; for July 31, 2025).
                </p>
              </li>
              <li>
                <p className="font-bold">Edit Responses:</p>
                <p className="text-sm">
                  Update answers to reflect recent changes in
                  practices.
                </p>
              </li>
              <li>
                <p className="font-bold">Use Search/Filter:</p>
                <p className="text-sm">
                  Use the search bar to find specific topics
                  or filter questions by columns (Evidence,
                  Action Items, Owner and Due Date).
                </p>
              </li>
            </ul>
          </li>
        </ul>

        {/* Understanding Your Progress Section */}
        <p className="text-lg mt-6 mb-2">
          <b>Understanding Your Progress</b>
        </p>
        <ul className="list-disc space-y-2">
          <li>
            <p className="font-bold">Progress Overview:</p>
            <ul className="list-disc space-y-2 ml-6">
              <li>
                <p className="font-bold">Question Coverage:</p>
                <p className="text-sm">
                  Questions assess both financial impact on
                  your business and your impact on
                  society/environment.
                </p>
              </li>
              <li>
                <p className="font-bold">Editable Insights:</p>
                <p className="text-sm">
                  Edited responses ensure your assessment
                  remains accurate and up-to-date.
                </p>
              </li>
              <li>
                <p className="font-bold">Focused Analysis:</p>
                <p className="text-sm">
                  Search and filter options help you
                  prioritize specific areas for review.
                </p>
              </li>
            </ul>
          </li>
        </ul>

        {/* Next Steps Section */}
        <p className="text-lg mt-6 mb-2">
          <b>Next Steps</b>
        </p>
        <ul className="list-disc space-y-2">
          <li>
            <p className="font-bold">
              Completing Your Readiness Assessment:
            </p>
            <ul className="list-decimal space-y-2 ml-6">
              <li>
                <p>
                  Answer all questions thoughtfully to capture
                  a holistic view of materiality.
                </p>
              </li>
              <li>
                <p>
                  Use the search/filter tools to revisit and
                  update specific topics as needed.
                </p>
              </li>
              <li>
                <p>
                  Save your progress by clicking Save to
                  ensure your responses are stored.
                </p>
              </li>
              <li>
                <p>
                  Proceed to the Assessment page to visualize
                  your materiality impacts.
                </p>
              </li>
            </ul>
          </li>
        </ul>

        {/* Tip Section */}
        <div className="shadow-sm p-4 rounded-md mt-12 border dark:bg-[#282828] border-[#dadada]">
          <div className="flex items-center gap-4">
            <div className="bg-[#E8F3FC] rounded-full w-8 h-8 flex items-center justify-center">
              <FaCheck size="1.2rem" className="text-[#228BE6]" />
            </div>
            <p className="font-medium">
              Regularly update your answers to keep your
              assessment aligned with current practices!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
