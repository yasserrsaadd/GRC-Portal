import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle
} from "@/components/ui/dialog";
import { ManualInputPopUpProps } from "@/lib/types/collect.types";
import { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";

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

 const myListQuantity =
  item == "quantityKeys" && customFactors[0]?.quantityKeys;
 const myObjQuantity: Record<string, null> | false =
  item == "quantityKeys" &&
  myListQuantity?.reduce((obj: Record<string, null>, key: string) => {
   obj[key] = null;
   return obj;
  }, {});
 const myListPayload =
  item == "additional_payload" && customFactors[0]?.additionalPayload;

 const [quantity, setquantity] = useState(myObjQuantity);

  return (
  <Dialog open={opened} onOpenChange={(open) => !open && close()}>
    <DialogContent className="dark:bg-[#282828] dark:text-white max-w-6xl">
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
      </DialogHeader>
      {item === "quantityKeys" ? (
      <div className="flex gap-5">
       {Object.entries(quantity || {}).map(([key, value], i) => (
        <Input
         key={key}
         label={key}
         placeholder="Enter Number..."
         value={inputValues?.[item]?.[key] || ""}
         onChange={(e) => handleInputChange(key, e, item)}
         radius={10}
         rightSection={" "}
         size="md"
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
            label={key}
            placeholder="Select item..."
            data={value}
            rightSection={!inputValues?.[item]?.[key] && <IoIosArrowDown />}
            value={inputValues?.[item]?.[key] || ""}
            onChange={(e) => handleInputChange(key, e, item)}
            radius={10}
            size="md"
            clearable
           />
          ) : value === null ? (
           <Input
            key={key}
            label={key}
            placeholder="Enter Number..."
            value={inputValues?.[item]?.[key] || ""}
            onChange={(e) => handleInputChange(key, e, item)}
            radius={10}
            rightSection={" "}
            size="md"
           />
          ) : null}
         </>
        ))}
       </div>
      )
     )}
    </>
   }

   <Button
    onClick={() => {
     handleSaveAdditionalPayload(item);
    }}
    radius={10}
    size="md"
    className="mt-4"
   >
    {t("save")}
   </Button>
  </Dialog>
 );
}
