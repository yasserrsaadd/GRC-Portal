
import { FaCheck } from "react-icons/fa";

export default function DoubleMaterialityGuide() {
    return (
        <div mx="auto" className="max-w-[1200px]" p="md">
            <h1 order={1} mb="xl">
                Double Materiality Readiness User Guide
            </h1>

            {/* Overview Section */}
            <div spacing="lg">
                <p size="lg" mb="sm">
                    <b>Overview</b>
                </p>
                <p c="dimmed">
                    Materiality Assessment helps you evaluate the financial and
                    societal impacts of ESG (Environmental, Social, Governance)
                    factors.
                </p>

                {/* Getting Started Section */}
                <p size="lg" mt="lg" mb="sm">
                    <b>Getting Started</b>
                </p>
                <ul listStyleType="disc" spacing="sm">
                    <li>
                        <p fw={700}>Accessing the Readiness Page</p>
                        <ul listStyleType="circle" spacing="sm" ml="1.5rem">
                            <li>
                                <p fw={400}>
                                    Login: Log into the system using your
                                    credentials
                                </p>
                            </li>
                            <li>
                                <p fw={400}>
                                    Navigate: From the main dashboard, select
                                    Materiality Assessment to access the
                                    Readiness dashboard.
                                </p>
                            </li>
                        </ul>
                    </li>
                </ul>

                {/* Page Structure Section */}
                <p size="lg" mt="lg" mb="sm">
                    <b>Page Structure</b>
                </p>
                <ul listStyleType="disc" spacing="sm">
                    <li>
                        <p fw={700}>The Readiness page includes:</p>
                        <ul listStyleType="circle" spacing="sm" ml="1.5rem">
                            <li>
                                <p fw={400}>
                                    Assessment Questions: Questions to evaluate
                                    financial and societal impacts.
                                </p>
                            </li>
                            <li>
                                <p fw={400}>
                                    Editable Responses: To review and update
                                    previous answers.
                                </p>
                            </li>
                            <li>
                                <p fw={400}>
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
                <p size="lg" mt="lg" mb="sm">
                    <b>Interacting with the Readiness Page</b>
                </p>
                <ul listStyleType="disc" spacing="sm">
                    <li>
                        <p fw={700}>Answer Questions:</p>
                        <p size="sm">
                            Respond to questions assessing Double Materiality
                            Readiness by selecting:
                        </p>
                        <ul
                            listStyleType="lower-alpha"
                            spacing="sm"
                            ml="1.5rem"
                        >
                            <li>
                                <p fw={700}>Assessment Levels:</p>
                                <ul
                                    listStyleType="decimal"
                                    spacing="sm"
                                    ml="1.5rem"
                                >
                                    <li>
                                        <p fw={700}>Not Started</p>
                                    </li>
                                    <li>
                                        <p fw={700}>Not Applicable</p>
                                    </li>
                                    <li>
                                        <p fw={700}>Initial Planning</p>
                                    </li>
                                    <li>
                                        <p fw={700}>In Development</p>
                                    </li>
                                    <li>
                                        <p fw={700}>
                                            Partially Implemented
                                        </p>
                                    </li>
                                    <li>
                                        <p fw={700}>Fully Implemented</p>
                                    </li>
                                </ul>
                            </li>
                            <li>
                                <p fw={700}>Priority:</p>
                                <ul
                                    listStyleType="decimal"
                                    spacing="sm"
                                    ml="1.5rem"
                                >
                                    <li>
                                        <p fw={700}>Top</p>
                                    </li>
                                    <li>
                                        <p fw={700}>High</p>
                                    </li>
                                    <li>
                                        <p fw={700}>Medium</p>
                                    </li>
                                    <li>
                                        <p fw={700}>Low</p>
                                    </li>
                                </ul>
                            </li>
                            <li>
                                <p fw={700}>Evidence/Action Item:</p>
                                <p size="sm">
                                    Upload or link supporting documents (e.g.,
                                    project plans, vendor agreements) to
                                    validate the initiative.
                                </p>
                            </li>
                            <li>
                                <p fw={700}>Owner:</p>
                                <p size="sm">
                                    Assign a responsible individual or team
                                    (e.g., &quot;Sustainability Manager,&quot; &quot;Operations
                                    Team&quot;).
                                </p>
                            </li>
                            <li>
                                <p fw={700}>Due Date:</p>
                                <p size="sm">
                                    Set a deadline for completion (e.g.,
                                    &quot;2025-07-31&quot; for July 31, 2025).
                                </p>
                            </li>
                            <li>
                                <p fw={700}>Edit Responses:</p>
                                <p size="sm">
                                    Update answers to reflect recent changes in
                                    practices.
                                </p>
                            </li>
                            <li>
                                <p fw={700}>Use Search/Filter:</p>
                                <p size="sm">
                                    Use the search bar to find specific topics
                                    or filter questions by columns (Evidence,
                                    Action Items, Owner and Due Date).
                                </p>
                            </li>
                        </ul>
                    </li>
                </ul>

                {/* Understanding Your Progress Section */}
                <p size="lg" mt="lg" mb="sm">
                    <b>Understanding Your Progress</b>
                </p>
                <ul listStyleType="disc" spacing="sm">
                    <li>
                        <p fw={700}>Progress Overview:</p>
                        <ul listStyleType="disc" spacing="sm" ml="1.5rem">
                            <li>
                                <p fw={700}>Question Coverage:</p>
                                <p size="sm">
                                    Questions assess both financial impact on
                                    your business and your impact on
                                    society/environment.
                                </p>
                            </li>
                            <li>
                                <p fw={700}>Editable Insights:</p>
                                <p size="sm">
                                    Edited responses ensure your assessment
                                    remains accurate and up-to-date.
                                </p>
                            </li>
                            <li>
                                <p fw={700}>Focused Analysis:</p>
                                <p size="sm">
                                    Search and filter options help you
                                    prioritize specific areas for review.
                                </p>
                            </li>
                        </ul>
                    </li>
                </ul>

                {/* Next Steps Section */}
                <p size="lg" mt="lg" mb="sm">
                    <b>Next Steps</b>
                </p>
                <ul listStyleType="disc" spacing="sm">
                    <li>
                        <p fw={700}>
                            Completing Your Readiness Assessment:
                        </p>
                        <ul listStyleType="decimal" spacing="sm" ml="1.5rem">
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
                <div shadow="sm" p="md" radius="md" mt="xl" withBorder className="dark:bg-[#282828] dark:p-white dark:border-gray-700">
                    <div position="apart">
                        <div variant="light" radius="xl" size="2rem">
                            <FaCheck size="1.2rem" />
                        </div>
                        <p fw={500}>
                            Regularly update your answers to keep your
                            assessment aligned with current practices!
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
