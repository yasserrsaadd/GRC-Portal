import RegionalSettings from "./_components/RegionalSettings";
import VehicleGroup from "./_components/VehicleGroup";

export default function page() {
    return (
        <>
            <VehicleGroup GroupName="A" />
            <RegionalSettings GroupName="A" />
        </>
    );
}
