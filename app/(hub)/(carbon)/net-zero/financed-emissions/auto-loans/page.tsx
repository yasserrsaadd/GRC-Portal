'use client'
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import RegionalSettings from "./_components/RegionalSettings";
import VehicleGroup from "./_components/VehicleGroup";

export default function page() {
    const [vehicleGroups, setVehicleGroups] = useState<Record<string, any>>({ group1: {} });
    const [regionalSettings, setRegionalSettings] = useState({});
    useEffect(() => {
        console.log("Current Values:", vehicleGroups);
    }, [vehicleGroups]);

    return (
        <div className="flex flex-col gap-4">
            <form className="flex flex-col gap-4">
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
                <Button type="submit">
                    Submit
                </Button>
            </form>
        </div>
    );
}
