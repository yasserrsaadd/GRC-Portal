'use client'
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import RegionalSettings from "./_components/RegionalSettings";
import VehicleGroup from "./_components/VehicleGroup";
import Result from "./_components/result";

import Requests from "@/lib/api";

export default function page() {
    const [vehicleGroups, setVehicleGroups] = useState<Record<string, any>>({ group1: {} });
    const [regionalSettings, setRegionalSettings] = useState({});
    const [resultData, setResultData] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        console.log("Current Values:", vehicleGroups);
    }, [vehicleGroups]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Transform vehicleGroups to the expected format
        const vehicleGroupsArray = Object.values(vehicleGroups).map((group: any, index) => ({
            groupId: index + 1,
            groupName: group.groupName || `Vehicle Group ${index + 1}`,
            loanCount: parseFloat(group.numberOfLoans) || 0,
            totalOutstanding: parseFloat(group.totalOutstanding) || 0,
            avgVehicleValue: parseFloat(group.avgVehicleValue) || 0,
            vehicleCategory: group.vehicleCategory || "",
            fuelType: group.fuelType || "",
            yearRange: group.yearRange || "",
            avgMileage: parseFloat(group.avgAnnualMileage) || 0,
            avgLoanTerm: parseFloat(group.avgLoanTerm) || 0,
            dataSource: group.dataSource || "epa",
            emissionFactor: parseFloat(group.emissionFactor) || 0
        }));

        const requestData = {
            method: regionalSettings?.method || "manual",
            reportingYear: regionalSettings?.reportingYear || new Date().getFullYear(),
            regionalSettings: {
                primaryMarket: regionalSettings?.primaryMarket || "us",
                gridEmissionFactor: regionalSettings?.gridEmissionFactor || 386,
                includeScope3: regionalSettings?.includeScope3 || false
            },
            vehicleGroups: vehicleGroupsArray
        };

        try {
            setLoading(true);
            const response = await Requests.PCAF.motorVehicleLoans(requestData);
            console.log("API Response:", response);
            setResultData(response?.data);
        } catch (error) {
            console.error("API Error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col gap-4">
            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
                <div className="flex flex-col gap-2 border rounded-2xl p-4 bg-background">
                    <h1 className="text-2xl font-bold">Vehicle Groups</h1>
                    <div className="text-muted-foreground">Group similar vehicles together (e.g., by type, fuel, year range) for efficient calculation</div>
                    <div className="flex flex-col gap-2">
                        {Object.keys(vehicleGroups).map((groupKey, index) => (
                            <VehicleGroup
                                key={index}
                                GroupName={"Group " + (index + 1)}
                                deleteGroup={Object.keys(vehicleGroups).length > 1 ? () => {
                                    setVehicleGroups(old => {
                                        const updated: any = { ...old };
                                        delete updated[`group${index + 1}`];
                                        return updated;
                                    });
                                } : undefined}
                                setChanges={(e: any) => {
                                    const newvalue: any = e(vehicleGroups[`group${index + 1}`] || {});
                                    setVehicleGroups(old => { return { ...old, [`group${index + 1}`]: { ...newvalue } } });
                                }}
                            />
                        ))}
                    </div>
                    <Button
                        type="button"
                        className="mt-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition w-fit"
                        onClick={() => setVehicleGroups(old => { return { ...old, [`group${Object.keys(old).length + 1}`]: {} } })}
                    >
                        Add Vehicle Group
                    </Button>
                </div>
                <RegionalSettings setChanges={(e) => {
                    const newvalue = e(regionalSettings);
                    setRegionalSettings(newvalue);
                }} />
                <Button type="submit" disabled={loading}>
                    {loading ? "Submitting..." : "Submit"}
                </Button>
            </form>
            {resultData && <Result data={resultData} />}
        </div>
    );
}
