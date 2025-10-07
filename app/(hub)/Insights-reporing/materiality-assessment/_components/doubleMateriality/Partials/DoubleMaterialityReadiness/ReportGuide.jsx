
import { FaCheck } from "react-icons/fa";

export default function DoubleMaterialityReportingGuide() {
    return (
        <div mx="auto" className="max-w-[1200px]" p="md">
            <h1 order={1} mb="xl">
                Double Materiality Reporting User Guide
            </h1>

            {/* Page Structure Section */}
            <div spacing="lg">
                <p size="lg" mb="sm">
                    <b>Page Structure</b>
                </p>
                <ul listStyleType="disc" spacing="sm">
                    <li>
                        <p fw={700}>The Reporting page includes:</p>
                        <ul listStyleType="circle" spacing="sm" ml="1.5rem">
                            <li>
                                <p fw={400}>
                                    Visualized Reports: Displays assessment data
                                    in an easy-to-understand format.
                                </p>
                            </li>
                            <li>
                                <p fw={400}>
                                    Share Option: The ability to distribute
                                    reports to stakeholders.
                                </p>
                            </li>
                            <li>
                                <p fw={400}>
                                    Download Feature: To save reports for
                                    offline access.
                                </p>
                            </li>
                        </ul>
                    </li>
                </ul>

                {/* Interacting with the Reporting Page Section */}
                <p size="lg" mt="lg" mb="sm">
                    <b>Interacting with the Reporting Page</b>
                </p>
                <ul listStyleType="disc" spacing="sm">
                    <li>
                        <p fw={700}>View Reports:</p>
                        <p size="sm">
                            Explore visualized data from your materiality
                            assessment.
                        </p>
                    </li>
                    <li>
                        <p fw={700}>Share Reports:</p>
                        <p size="sm">
                            Send reports to team members or stakeholders.
                        </p>
                    </li>
                    <li>
                        <p fw={700}>Download Reports:</p>
                        <p size="sm">
                            Save reports for offline use or record-keeping.
                        </p>
                    </li>
                </ul>

                {/* Understanding Progress Section */}
                <p size="lg" mt="lg" mb="sm">
                    <b>Understanding Your Progress</b>
                </p>
                <ul listStyleType="disc" spacing="sm">
                    <li>
                        <p fw={700}>Report Overview:</p>
                        <ul listStyleType="disc" spacing="sm" ml="1.5rem">
                            <li>
                                <p fw={700}>Visual Insights:</p>
                                <p size="sm">
                                    Reports present your materiality assessment
                                    results clearly.
                                </p>
                            </li>
                            <li>
                                <p fw={700}>Stakeholder Focus:</p>
                                <p size="sm">
                                    Designed to meet stakeholder expectations
                                    for transparency.
                                </p>
                            </li>
                        </ul>
                    </li>
                </ul>

                {/* Next Steps Section */}
                <p size="lg" mt="lg" mb="sm">
                    <b>Next Steps</b>
                </p>
                <ul listStyleType="lower-alpha" spacing="sm" ml="1.5rem">
                    <li>
                        <p>Leveraging Your Reports:</p>
                        <ul listStyleType="decimal" spacing="sm" ml="1.5rem">
                            <li>
                                <p>
                                    Use visualized reports to identify key
                                    materiality insights for decision-making.
                                </p>
                            </li>
                            <li>
                                <p>
                                    Share reports with stakeholders to build
                                    trust and enhance collaboration.
                                </p>
                            </li>
                            <li>
                                <p>
                                    Download reports for offline access or to
                                    maintain records.
                                </p>
                            </li>
                            <li>
                                <p>
                                    Regularly generate new reports to track
                                    progress over time.
                                </p>
                            </li>
                        </ul>
                    </li>
                </ul>

                {/* Tip Section */}
                <div shadow="sm" p="md" radius="md" mt="xl" withBorder className="dark:bg-[#282828] dark:text-white dark:border-gray-700">
                    <div position="apart">
                        <div variant="light" radius="xl" size="2rem">
                            <FaCheck size="1.2rem" />
                        </div>
                        <p fw={500}>
                            Share your report with stakeholders to demonstrate
                            your commitment to responsible practices!
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
