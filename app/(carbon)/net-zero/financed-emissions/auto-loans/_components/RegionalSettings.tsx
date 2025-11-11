'use client'

import InputControl from "./InputControl";

interface VehicleGroupProps {
    GroupName: string;
    setChanges?: (changes: any) => void;
}

export default function RegionalSettings({ GroupName, setChanges }: VehicleGroupProps) {
    return (
        <section className="p-4 border rounded-xl">
            <h1 className="font-bold text-2xl">Regional Settings</h1>
            <div className="grid grid-cols-3 gap-x-4">
                <InputControl
                    label="Fuel Type"
                    inputType="select"
                    inputPlaceholder="Select fuel"
                    options={[
                        { value: 'gasoline', label: 'Gasoline' },
                        { value: 'diesel', label: 'Diesel' },
                        { value: 'hybrid', label: 'Hybrid' },
                        { value: 'electric', label: 'Electric' },
                        { value: 'other', label: 'Other' },
                    ]}
                    onChange={(value) => setChanges && setChanges((old) => ({ ...old, fuelType: value }))}
                    required
                />
                <InputControl
                    label="Avg Annual Mileage"
                    inputType="number"
                    inputPlaceholder="12000"
                    description="Miles/year"
                    onChange={(value) => console.log(value)}
                    required
                    hideNumberArrows
                    min={0}
                    onChange={(value) => setChanges && setChanges((old) => ({ ...old, avgAnnualMileage: value }))}
                />
                <InputControl
                    label="Year Range"
                    inputType="select"
                    inputPlaceholder="Select year range"
                    options={[
                        { value: 'before-2000', label: 'Before 2000' },
                        { value: '2000-2010', label: '2000-2010' },
                        { value: '2011-2020', label: '2011-2020' },
                        { value: '2021-present', label: '2021-Present' },
                    ]}
                    onChange={(value) => setChanges && setChanges((old) => ({ ...old, yearRange: value }))}
                    required
                />
            </div>
        </section>
    );
}
