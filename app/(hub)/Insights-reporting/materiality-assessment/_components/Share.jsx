import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { CiShare2 } from "react-icons/ci";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const Share = ({ link, btnStyle, disabled }) => {

  const { t } = useTranslation();

  const [open, setOpen] = useState(false);

  const [shareTo, setShareTo] = useState("");

  return (
    <div className="">
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button
            className={btnStyle || "border-[1px] flex items-center px-4 justify-between w-[195px] h-[56px] text-[17px] font-bold rounded-lg text-secondary-300 border-secondary-300 bg-white hover:text-white hover:bg-secondary-300"}
            disabled={disabled}
          >
            <span>{t("share")}</span>
            <span>
              <CiShare2 className="text-lg ms-2" />
            </span>
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px] dark:bg-[#2d2d2d] bg-white">
          <DialogHeader>
            <DialogTitle className="dark:text-white text-black">{t("share")}</DialogTitle>
            <DialogDescription className="dark:text-gray-300 text-gray-600">
              Share the sustainability assessment results via email
            </DialogDescription>
          </DialogHeader>
          <div className="text-center">
            <Input
              placeholder="Write email"
              value={shareTo}
              onChange={(e) => setShareTo(e.currentTarget.value)}
              className="dark:bg-[#424242] dark:text-white dark:border-gray-600"
            />
            <a
              href={`mailto:${shareTo}?subject=Sustainability%20Maturity%20Assessment%20Results&body=Here%20is%20the%20link%20to%20the%20report:%20${link}`}
              target="_blank"
              className={`${shareTo
                ? "bg-[#2b939c] border-primary text-primary dark:text-white"
                : "pointer-events-none bg-gray-400"
                } inline-block mt-4 border-2  mx-3  bg-opacity-10 px-10 py-2 rounded-lg active:scale-95 transition-all`}
            >
              Share
            </a>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Share;
