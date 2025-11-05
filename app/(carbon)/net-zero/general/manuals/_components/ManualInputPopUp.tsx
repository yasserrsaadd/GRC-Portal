import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { ManualInputPopUpProps } from "@/lib/types/collect.types";
import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function ManualInputPopUp({
  opened,
  close,
  PopUpInputs,
  handleSaveAdditionalPayload,
  handleInputChange,
  title,
  item,
  inputValues,
  customFactors = [],
  assignDataBasedOnActivity,
  handleModalChange,
}: ManualInputPopUpProps) {
  const [selectedId, setSelectedId] = useState(0);

  const myListQuantity = item === "quantityKeys" ? customFactors[0]?.quantityKeys : undefined;
  const myObjQuantity: Record<string, null> | undefined =
    Array.isArray(myListQuantity)
      ? myListQuantity.reduce((obj: Record<string, null>, key: string) => {
          obj[key] = null;
          return obj;
        }, {})
      : undefined;
  const myListPayload = item === "additional_payload" ? customFactors[0]?.additionalPayload : undefined;

  const [quantity, setquantity] = useState(myObjQuantity);
  const { t } = useTranslation();

  return (
    <Dialog open={opened} onOpenChange={(open) => !open && close?.()}>
      <DialogContent className="dark:bg-[#282828] dark:text-white max-w-6xl">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        {item === "quantityKeys" ? (
          <div className="flex gap-5">
            {Object.entries(quantity || {}).map(([key, value], i) => (
              <Input
                key={key}
                placeholder="Enter Number..."
                value={inputValues?.[item]?.[key] || ""}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange?.(key, e, item)}
              />
            ))}
          </div>
        ) : (
          item === "additional_payload" && (
            <div className="grid lg:grid-cols-3 gap-5">
              {Object.entries(myListPayload || {}).map(([key, value], indx) => (
                <>
                  {Array.isArray(value) ? (
                    <Select
                      key={key}
                      placeholder="Select item..."
                      data={value}
                      value={inputValues?.[item]?.[key] || ""}
                      onValueChange={(e: any) => handleInputChange?.(key, e, item)}
                    />
                  ) : value === null ? (
                    <Input
                      key={key}
                      placeholder="Enter Number..."
                      value={inputValues?.[item]?.[key] || ""}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleInputChange?.(key, e, item)}
                    />
                  ) : null}
                </>
              ))}
            </div>
          )
        )}
        <Button
          onClick={() => {
            if (item !== undefined && handleSaveAdditionalPayload) {
              handleSaveAdditionalPayload(item);
            }
          }}
          className="mt-4"
        >
          {t?.("save")}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
