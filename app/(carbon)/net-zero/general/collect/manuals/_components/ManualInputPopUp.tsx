import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from "@/components/ui/select";
import { ManualInputPopUpProps } from "@/lib/types/collect.types";
import type { ChangeEvent } from "react";
import { useState } from "react";

export default function ManualInputPopUp({
  opened,
  close,
  PopUpInputs,
  handleSaveAdditionalPayload,
  t,
  handleInputChange,
  title,
  item,
  inputValues,
  customFactors = [],
  assignDataBasedOnActivity,
  handleModalChange,
}: ManualInputPopUpProps) {
  const [selectedId, setSelectedId] = useState(0);

  const myListQuantity = item === "quantityKeys"
    ? (customFactors[0]?.quantityKeys || []) as string[]
    : [];

  const myObjQuantity = item === "quantityKeys"
    ? myListQuantity.reduce<Record<string, null>>((obj, key) => {
      obj[key] = null;
      return obj;
    }, {})
    : {};

  const myListPayload = item === "additional_payload"
    ? customFactors[0]?.additionalPayload || {}
    : {};

  const [quantity, setquantity] = useState(myObjQuantity);

  return (
    <Dialog open={opened} onOpenChange={(open) => !open && close?.()}>
    <Dialog open={opened} onOpenChange={(open) => !open && close?.()}>
      <DialogContent className="dark:bg-[var(--bg-elevated)] dark:text-[var(--text-primary)] max-w-6xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>

        {item === "quantityKeys" ? (
          <div className="flex gap-5">
            {Object.entries(quantity || {}).map(([key, value], i) => (
              <div key={key} className="flex flex-col gap-2 flex-1">
                <label className="text-sm font-medium">{key}</label>
                <Input
                  placeholder="Enter Number..."
                  type="number"
                  value={inputValues?.[item]?.[key] || ""}
                  onChange={(e: ChangeEvent<HTMLInputElement>) => 
                    handleInputChange?.(key, e, item)
                  }
                  className="w-full"
                  min={0}
                  step="0.01"
                />
              </div>
            ))}
          </div>
        ) : item === "additional_payload" && (
          <div className="grid lg:grid-cols-3 gap-5">
            {Object.entries(myListPayload || {}).map(([key, value], indx) => (
              <div key={key} className="flex flex-col gap-2">
                {Array.isArray(value) ? (
                  <>
                    <label className="text-sm font-medium">{key}</label>
                    <Select
                      value={inputValues?.[item]?.[key] || ""}
                      onValueChange={(value: string) => 
                        handleInputChange?.(key, { target: { value } }, item)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select item..." />
                      </SelectTrigger>
                      <SelectContent>
                        {value.map((v: string) => (
                          <SelectItem key={v} value={v}>
                            {v}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </>
                ) : value === null ? (
                  <>
                    <label className="text-sm font-medium">{key}</label>
                    <Input
                      placeholder="Enter Number..."
                      type="number"
                      value={inputValues?.[item]?.[key] || ""}
                      onChange={(e: ChangeEvent<HTMLInputElement>) => 
                        handleInputChange?.(key, e, item)
                      }
                      className="w-full"
                      min={0}
                      step="0.01"
                    />
                  </>
                ) : null}
              </div>
            ))}
          </div>
        )}

        <Button
          onClick={() => handleSaveAdditionalPayload?.(item || "")}
          className="mt-4"
          size="lg"
        >
          {t?.("save")}
        </Button>
      </DialogContent>
    </Dialog>
  );
}