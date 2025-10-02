
  
  const updates = [
    {
      date: "28 Feb 2025 - J Smith",
      text: "Pilot testing completed for 5 applications. Results positive, minor adjustments needed. Proceeding with full rollout.",
    },
    {
      date: "15 Feb 2025 - J Smith",
      text: "System design approved by stakeholders. Development 80% complete. Testing phase to begin next week.",
    },
    {
      date: "01 Feb 2025 - J Smith",
      text: "Requirements gathering completed. Technical specifications finalized. Development team assigned.",
    },
  ];

  interface Owner {
    name?: string;
    // Add other owner properties as needed
  }
  
  interface CapReviewModalProps {
    close: () => void;
    data: {
      status?: string;
      priority?: string;
      owner?: Owner;
      due_at?: string;
      created_at?: string;
      description?: string;
      risk?: string;
      impact?: string;
      corrective_action?: string;
      success_criteria?: string;
      recent_updates?: string;
      audit_tracking?: string;
      follow_up_strategy?: string;
      last_follow_up?: string;
      next_follow_up?: string;
      follow_up_frequency?: string;
      reminders_sent?: string;
    };
    openEdit: () => void;
  }

// interface CapReviewModalProps {
//   opened: boolean;
//   close: () => void;
//   data: {
//     status?: string;
//     priority?: string;
//     owner?: {
//       name?: string;
//       [key: string]: any;
//     };
//     due_at?: string;
//     [key: string]: any;
//   };
//   openEdit: () => void;
// }
  
  export default function CapReviewModal({ close,data,openEdit }: CapReviewModalProps) {
    console.log("🚀 ~ CapReviewModal ~ data:", data)
    return (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{
            backgroundColor: "rgba(0,0,0,0.4)",
          }}
          onClick={close}
        >
          <div
            className="bg-white rounded-lg shadow-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto border p-6 relative"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl"
              onClick={close}
              aria-label="Close"
              type="button"
            >
              &times;
            </button>
            <div className="flex flex-col gap-y-2">
              {/* CAP Details */}
              <div className="p-4 border rounded-md">
                <h5 className="text-sm font-medium mb-2">
                  CAP Details
                </h5>
                <div className="flex flex-col gap-y-2 items-stretch justify-stretch mt-1">
                  <div className="flex items-center justify-between">
                    <strong className="font-normal">Status:</strong>
                    <div>
                      {data?.status || "In Progress"}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <strong className="font-normal">Priority:</strong>
                    <div>
                      {data?.priority || "Medium"}
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <strong className="font-normal">Owner:</strong>
                    {data?.owner?.name || "J. Smith"}
                  </div>
                  <div className="flex items-center justify-between">
                    <strong className="font-normal">Due Date:</strong>
                    {data?.due_at
                      ? new Date(data.due_at).toLocaleDateString(undefined, {
                          year: "numeric",
                          month: "short",
                          day: "2-digit",
                        })
                      : "-"}
                  </div>
                  {/* <div className="flex items-center justify-between">
                    <strong className="font-normal">Created:</strong>{" "}
                    {new Date(data?.created_at || "").toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "short",
                      day: "2-digit",
                    })}
                  </div> */}
                </div>
              </div>
              {/* Related Finding */}
              <div className="flex flex-col gap-y-2">
                <h5 className="text-sm font-medium mb-2">
                  Related Finding
                </h5>
                <div
                  className="p-4 border rounded-md"
                  style={{
                    backgroundColor: "#D9EBFF33",
                    borderLeft: "8px solid #1A7DD2",
                  }}
                >
                  <div className="text-sm font-medium mb-2">
                    FND-2025-01
                  </div>
                  <div className="text-sm mt-2">
                    {data?.description || "Access reviews not automated for critical apps"}
                  </div>
                  <div className="text-sm mt-2">
                    Risk: High | Impact: Medium
                  </div>
                </div>
              </div>
              {/* Corrective Action */}
              <div className="flex flex-col gap-y-2">
                <h5 className="text-sm font-medium mb-2">
                  Corrective Action
                </h5>
                <div
                  className="p-4 border rounded-md"
                  style={{
                    backgroundColor: "#E7ECF166",
                    borderLeft: "8px solid #556262",
                  }}
                >
                  <div>
                    <ol
                      style={{
                        listStyleType: "decimal",
                        paddingLeft: "1rem",
                        margin: 0,
                        color: "#272727",
                      }}
                    >
                      <li>
                        <div className="text-sm">
                          Implement automated access review process for critical
                          applications including quarterly certification workflow and
                          exception reporting framework.
                        </div>
                      </li>
                    </ol>
                  </div>
                </div>
                {/* Auditor Notes Box */}
                <div className="p-4 border rounded-md">
                  <div className="text-sm font-medium mb-2">
                    Auditor Notes
                  </div>
                  <ul
                    style={{
                      fontSize: "0.85rem",
                      marginTop: "0.5rem",
                      paddingLeft: "1rem",
                      color: "#272727",
                      listStyleType: "disc",
                    }}
                  >
                    <li>Covers 15 critical applications</li>
                    <li>Must include privileged access monitoring</li>
                    <li>Exception workflow needs AC approval process</li>
                    <li>Testing evidence required before closure</li>
                  </ul>
                </div>
              </div>
              {/* Success Criteria */}
              <div className="flex flex-col gap-y-2">
                <h5 className="text-sm font-medium mb-2">
                  Success Criteria
                </h5>
                <div className="p-4 border rounded-md">
                  <ul className="text-sm">
                    <li>Automated review system operational for all critical apps</li>
                    <li>Quarterly certification process documented</li>
                    <li>Exception handling procedures established</li>
                    <li>100% compliance within 6 months</li>
                    <li>Management dashboard operational</li>
                  </ul>
                </div>
              </div>
              {/* Recent Updates */}
              <div className="flex flex-col gap-y-2">
                <h5 className="text-sm font-medium mb-2">
                  Recent Updates
                </h5>
                <div className="flex flex-col gap-y-2">
                  {updates.map((item, index) => (
                    <div className="p-4 border rounded-md" key={index}>
                      <div className="text-sm font-medium mb-2">
                        {item.date}
                      </div>
                      <div className="text-sm font-medium mb-2">
                        {item.text}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Audit Tracking */}
              <div className="flex flex-col gap-y-2">
                <h5 className="text-sm font-medium mb-2">
                  Audit Tracking
                </h5>
                <div className="flex items-center justify-between mt-1">
                  <strong>Last Follow-up:</strong> 21 Feb 2025
                </div>
                <div className="flex items-center justify-between">
                  <strong>Next Follow-up:</strong> 28 Feb 2025
                </div>
                <div className="flex items-center justify-between">
                  <strong>Follow-up Frequency:</strong> Weekly (Every Friday)
                </div>
                <div className="flex items-center justify-between">
                  <strong>Reminders Sent:</strong> 3 so far
                </div>
              </div>
              {/* Follow-up Strategy */}
              <div className="p-4 border rounded-md">
                <h5 className="text-sm font-medium mb-2">
                  Follow-up Strategy
                </h5>
                <div className="text-sm">
                  Weekly check-ins due to high priority. Request testing evidence
                  before final closure. Escalate to CCT if delayed beyond 20 Mar.
                </div>
              </div>
              {/* Buttons */}
              <div className="flex items-center justify-between mt-4">
                <button
                  onClick={close}
                  className="px-4 py-2 rounded-md border border-gray-300 bg-gray-100 hover:bg-gray-200"
                >
                  Close
                </button>
                <div className="flex items-center gap-x-2">
                  <button className="px-4 py-2 rounded-md border border-blue-300 bg-blue-100 hover:bg-blue-200">
                    Send Reminder
                  </button>
                  <button
                    className="px-4 py-2 rounded-md border border-green-300 bg-green-100 hover:bg-green-200"
                    onClick={openEdit}
                  >
                    Edit CAP
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
    );
  }
  