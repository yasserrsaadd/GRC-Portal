import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React, { useEffect, useRef } from "react";

export interface LargeBorrower {
  id: number;
  companyName: string;
  outstandingLoan: string;
  totalAssets: string;
  annualEmissions: string;
  isEditing: boolean;
}

interface LargeBorrowerCardProps {
  borrower: LargeBorrower;
  onInputChange: (borrowerId: number, field: keyof LargeBorrower, value: string) => void;
  onSave: (borrowerId: number) => void;
  onToggleEdit: (borrowerId: number) => void;
  onRemove: (borrowerId: number) => void;
}

export const LargeBorrowerCard: React.FC<LargeBorrowerCardProps> = ({
  borrower,
  onInputChange,
  onSave,
  onToggleEdit,
  onRemove,
}) => {
  const companyNameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (borrower.isEditing) {
      companyNameInputRef.current?.focus();
    }
  }, [borrower.isEditing]);

  return (
    <div className="flex flex-col gap-4 p-4 border border-border-muted rounded-lg bg-background">
      <div className="flex justify-between">
        <h4 className="text-lg font-semibold text-text">
          {borrower.companyName || "Company Name"}
        </h4>
        <div className="flex gap-2">
          {borrower.isEditing ? (
            <>
              <Button
                variant="outline"
                className="bg-primary/10 text-primary border-primary hover:bg-primary hover:text-bg-1"
                onClick={() => onSave(borrower.id)}
              >
                Save
              </Button>
              <Button
                variant="outline"
                className="bg-bg-4 hover:bg-bg-5 text-text border-border"
                onClick={() => onToggleEdit(borrower.id)}
              >
                Cancel
              </Button>
            </>
          ) : (
            <>
              <Button
                variant="outline"
                className="bg-primary/10 text-primary border-primary hover:bg-primary hover:text-bg-1"
                onClick={() => onToggleEdit(borrower.id)}
              >
                Edit
              </Button>
              <Button
                variant="destructive"
                className="bg-danger-muted hover:bg-danger text-bg-1"
                onClick={() => onRemove(borrower.id)}
              >
                Remove
              </Button>
            </>
          )}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <Label htmlFor={`company-${borrower.id}`}>
            Company Name <span className="text-danger">*</span>
          </Label>
          <Input
            id={`company-${borrower.id}`}
            placeholder="e.g., ABC Manufacturing Corp"
            value={borrower.companyName}
            onChange={(e) => onInputChange(borrower.id, "companyName", e.target.value)}
            disabled={!borrower.isEditing}
            ref={borrower.isEditing ? companyNameInputRef : null}
            className="bg-background text-text border-border mt-2"
          />
        </div>
        <div>
          <Label htmlFor={`loan-${borrower.id}`}>
            Outstanding Loan ($M) <span className="text-danger">*</span>
          </Label>
          <Input
            id={`loan-${borrower.id}`}
            placeholder="e.g., 50"
            value={borrower.outstandingLoan}
            onChange={(e) => onInputChange(borrower.id, "outstandingLoan", e.target.value)}
            disabled={!borrower.isEditing}
            className="bg-background text-text border-border mt-2"
          />
        </div>
        <div>
          <Label htmlFor={`total-assets-${borrower.id}`}>
            Total Assets ($M) <span className="text-danger">*</span>
          </Label>
          <Input
            id={`total-assets-${borrower.id}`}
            placeholder="e.g., 500"
            value={borrower.totalAssets}
            onChange={(e) => onInputChange(borrower.id, "totalAssets", e.target.value)}
            disabled={!borrower.isEditing}
            className="bg-background text-text border-border mt-2"
          />
        </div>
        <div>
          <Label htmlFor={`emissions-${borrower.id}`}>
            Annual Emissions (tCO₂e) <span className="text-danger">*</span>
          </Label>
          <Input
            id={`emissions-${borrower.id}`}
            placeholder="e.g., 25000"
            value={borrower.annualEmissions}
            onChange={(e) => onInputChange(borrower.id, "annualEmissions", e.target.value)}
            disabled={!borrower.isEditing}
            className="bg-background text-text border-border mt-2"
          />
          <p className="text-xs text-text-muted mt-1">Scope 1 & 2 emissions</p>
        </div>
      </div>
    </div>
  );
};