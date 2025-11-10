"use client";

import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { CiShare2 } from "react-icons/ci";

interface ShareProps {
  link: string;
  btnStyle?: string;
  disabled?: boolean;
}

export default function Share({
  link,
  btnStyle,
  disabled,
}: ShareProps) {
  const { t } = useTranslation();
  const [opened, setOpened] = useState(false);
  const [shareTo, setShareTo] = useState("");

  return (
    <div>
      <Button
        onClick={() => setOpened(true)}
        className={
          btnStyle ||
          "border border-border-default flex items-center px-4 justify-between w-[195px] h-[56px] text-[17px] font-bold rounded-lg text-primary border-primary bg-background hover:text-primary-foreground hover:bg-primary"
        }
        disabled={disabled}
      >
        <span>{t("share")}</span>
        <span>
          <CiShare2 className="text-lg ms-2" />
        </span>
      </Button>
      <Dialog open={opened} onOpenChange={setOpened}>
        <DialogContent className="bg-background">
          <DialogHeader>
            <DialogTitle className="text-foreground">Share Report</DialogTitle>
          </DialogHeader>
          <div className="text-center space-y-4">
            <Input
              placeholder="Write email"
              className="h-12 bg-background text-foreground border-border-strong"
              value={shareTo}
              onChange={(e) => setShareTo(e.currentTarget.value)}
            />
            <a
              href={`mailto:${shareTo}?subject=Sustainability%20Maturity%20Assessment%20Results&body=Here%20is%20the%20link%20to%20the%20report:%20${link}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${
                shareTo
                  ? "bg-primary border-primary text-primary-foreground pointer-events-auto"
                  : "pointer-events-none bg-muted"
              } inline-block mt-4 border-2 mx-3 bg-opacity-10 px-10 py-2 rounded-lg active:scale-95 transition-all`}
            >
              Share
            </a>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

