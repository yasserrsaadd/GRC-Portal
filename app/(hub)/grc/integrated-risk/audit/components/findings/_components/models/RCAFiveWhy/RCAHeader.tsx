import { Button } from "@/components/ui/button";
import { DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { memo } from "react";

type RCAHeaderProps = {
  isIssue: boolean;
  isSuccess: boolean;
  onClickIssue: () => void;
  onClickSuccess: () => void;
};

const pillBaseClasses =
  "rounded-full px-4 h-9 text-sm font-semibold shadow-none border-none";
const activePillClasses =
  "bg-primary-main text-primary-foreground hover:bg-primary-hover";
const inactivePillClasses =
  "bg-bg-3 text-text-muted hover:bg-bg-4";

const RCAHeaderComponent = ({
  isIssue,
  isSuccess,
  onClickIssue,
  onClickSuccess,
}: RCAHeaderProps) => {
  const issueClasses = `${pillBaseClasses} ${
    isIssue ? activePillClasses : inactivePillClasses
  }`;

  const successClasses = `${pillBaseClasses} ${
    isSuccess ? activePillClasses : inactivePillClasses
  }`;

  return (
    <DialogHeader className="px-5 pb-3 pt-12">
      <DialogTitle className="flex items-center justify-between text-xl font-semibold">
        <span>{isIssue ? "Root Cause Analysis" : "Success Cause Analysis (5 Whys)"}</span>

        <div className="flex items-center gap-2">
          {/* AI Suggest – gradient blue → teal using tokens */}
          <Button
            size="sm"
            variant="default"
            className="rounded-full px-4 h-9 text-sm font-semibold shadow-none border-none text-primary-foreground"
            style={{
              background:
                "linear-gradient(90deg, var(--color-info) 0%, var(--color-primary-main) 100%)",
            }}
          >
            ✦ AI Suggest
          </Button>

          {/* Issue pill */}
          <Button
            size="sm"
            variant="ghost"
            className={issueClasses}
            onClick={onClickIssue}
          >
            Issue
          </Button>

          {/* Success pill */}
          <Button
            size="sm"
            variant="ghost"
            className={successClasses}
            onClick={onClickSuccess}
          >
            Success
          </Button>
        </div>
      </DialogTitle>

      <div className="text-sm text-text-muted">Linked to Finding #F-2025-07</div>
    </DialogHeader>
  );
};

export const RCAHeader = memo(RCAHeaderComponent);
