'use client'

import { Button } from "@/components/ui/button";
import InputControl from "./InputControl";

interface VehicleGroupProps {
    GroupName: string;
    setChanges?: (changes: any) => void;
    deleteGroup?: () => void;
}

export default function VehicleGroup({ GroupName, setChanges, deleteGroup }: VehicleGroupProps) {
    return (
        <section className="p-4 border rounded-xl">
            <div className="flex justify-between items-center mb-4">
                <h1 className="font-bold text-2xl">{GroupName}</h1>
                    <Button
                    type="button"
                        variant={"destructive"}
                        className="text-danger hover:underline"
                        onClick={deleteGroup}
                    >
                        Delete Group
                    </Button>
                
            </div>
            <div className="grid grid-cols-5 gap-x-4">
                <InputControl
                    label="Number of Loans"
                    inputType="number"
                    inputPlaceholder="e.g., 500"
                    description="Loans in this group"
                    onChange={(value) => setChanges && setChanges((old) => ({ ...old, numberOfLoans: value }))}
                    required
                    hideNumberArrows
                    min={0}
                />
                <InputControl
                    label="Total Outstanding ($M)"
                    inputType="number"
                    inputPlaceholder="e.g., 12.5"
                    description="Million USD"
                    onChange={(value) => setChanges && setChanges((old) => ({ ...old, totalOutstanding: value }))}
                    required
                    hideNumberArrows
                    min={0}
                />
                <InputControl
                    label="Avg Vehicle Value ($)"
                    inputType="number"
                    inputPlaceholder="e.g., 35000"
                    description="At origination"
                    onChange={(value) => setChanges && setChanges((old) => ({ ...old, avgVehicleValue: value }))}
                    required
                    hideNumberArrows
                    min={0}
                />
                <InputControl
                    label="Vehicle Category"
                    inputType="select"
                    options={[
                        { value: 'sedan', label: 'Sedan' },
                        { value: 'suv', label: 'SUV' },
                        { value: 'truck', label: 'Truck' },
                        { value: 'van', label: 'Van' },
                        { value: 'other', label: 'Other' },
                    ]}
                    inputPlaceholder="Select category"
                    onChange={(value) => setChanges && setChanges((old) => ({ ...old, vehicleCategory: value }))}
                    required
                />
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
                <InputControl
                    label="Avg Annual Mileage"
                    inputType="number"
                    inputPlaceholder="12000"
                    description="Miles/year"
                    onChange={(value) => setChanges && setChanges((old) => ({ ...old, avgAnnualMileage: value }))}
                    required
                    hideNumberArrows
                    min={0}
                />
                <InputControl
                    label="Avg Loan Term (years)"
                    inputType="number"
                    inputPlaceholder="5"
                    onChange={(value) => setChanges && setChanges((old) => ({ ...old, avgLoanTerm: value }))}
                    required
                    hideNumberArrows
                    min={0}
                />
                <InputControl
                    label="Data Source"
                    inputType="select"
                    inputPlaceholder="Select Source"
                    options={[
                        { value: 'internal', label: 'Internal Database' },
                        { value: 'third-party', label: 'Third-Party Provider' },
                        { value: 'other', label: 'Other' },
                    ]}
                    onChange={(value) => setChanges && setChanges((old) => ({ ...old, dataSource: value }))}
                    required
                />
                <InputControl
                    label="Emission Factor"
                    inputType="number"
                    inputPlaceholder="Auto-Calculated"
                    description="g CO₂/km or kWh/100km"
                    onChange={(value) => setChanges && setChanges((old) => ({ ...old, emissionFactor: value }))}
                    required
                    hideNumberArrows
                    min={0}
                />
                <div className="col-span-5 grid grid-cols-4 gap-x-4">
                    <InputControl
                        label="Attribution Factor (LTV)"
                        inputType="number"
                        inputPlaceholder="e.g., 0.85"
                        description="numeric field (0–1 range)"
                        onChange={(value) => setChanges && setChanges((old) => ({ ...old, attributionFactor: value }))}
                        required
                        hideNumberArrows
                        min={0}
                    />
                    <InputControl
                        label="Fuel Consumption"
                        inputType="number"
                        inputPlaceholder="12000"
                        description="(litres/km or litres/100km)"
                        onChange={(value) => setChanges && setChanges((old) => ({ ...old, fuelConsumption: value }))}
                        required
                        hideNumberArrows
                        min={0}
                    />
                    <InputControl
                        label="Electricity Consumption"
                        inputType="number"
                        inputPlaceholder="12000"
                        description="(litres/km or litres/100km)"
                        onChange={(value) => setChanges && setChanges((old) => ({ ...old, electricityConsumption: value }))}
                        required
                        hideNumberArrows
                        min={0}
                    />
                    <InputControl
                        label="Consumption Period"
                        inputType="select"
                        inputPlaceholder="e.g., Annual"
                        options={[
                            { value: 'annual', label: 'Annual' },
                            { value: 'monthly', label: 'Monthly' },
                            { value: 'other', label: 'Other' },
                        ]}
                        onChange={(value) => setChanges && setChanges((old) => ({ ...old, consumptionPeriod: value }))}
                        required
                    />
                </div>
            </div>
            <div>
                <p className="text-xl mt-2 flex bg-secondary p-2 pl-4 rounded-2xl"><span className="font-bold">Group Emissions Estimate:</span> - tCO₂e</p>
            </div>
        </section>
    );
}
