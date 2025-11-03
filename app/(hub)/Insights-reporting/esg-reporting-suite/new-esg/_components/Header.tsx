import { Button } from "@/components/ui/button";
import { BsDatabase } from "react-icons/bs";

export default function Header() {
  return (
    <div className="flex items-center justify-between mb-8 bg-background border-2 rounded-lg border-border-main p-4">
      <h1 className="text-xl font-bold text-text">ESG Reporting System</h1>
      <Button variant="outline" size="sm" className="bg-background border-border-main">
        <BsDatabase className="mr-2" />
        Data Mapping Guide
      </Button>
    </div>
  )
}
