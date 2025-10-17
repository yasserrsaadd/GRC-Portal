/* eslint-disable no-unused-vars */
"use client";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { memo, useCallback, useMemo, useState } from "react";
import { AddSupplierSection } from "./addSupplier/AddSupplierSection";
import EmissionsEstimator from "./emissions/EmissionsEstimator";
import SupplierInfo from "./SuppliersInfo";

export type TabValue = "add" | "info" | "estimator";

function LoadingOverlay() {
  return (
    <div className="pointer-events-none absolute inset-0 grid place-items-center rounded-lg bg-white/60 backdrop-blur-sm">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-gray-400 border-t-transparent" />
    </div>
  );
}

export type TabsBarProps = {
  value: TabValue;
  onValueChange: (v: TabValue) => void;
};

export const TabsBar = memo(function TabsBar({ value, onValueChange }: TabsBarProps) {
  const [isSwitching, setIsSwitching] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const listClass =
    "grid w-full grid-cols-3 gap-1 rounded-lg bg-white p-1.5 border-2 border-strong min-h-[8vh]";

  const triggerBase = [
    "relative w-full rounded-md px-6 py-3 text-sm font-medium",
    "bg-transparent text-gray-600 hover:text-gray-900 transition-all duration-200",
    "inline-flex items-center justify-center text-center",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0BA5A5] focus-visible:ring-offset-2",
    "data-[state=active]:bg-success-soft data-[state=active]:text-link data-[state=active]:font-bold data-[state=active]:shadow-sm",
    "before:absolute before:left-1 before:top-1/2 before:-translate-y-1/2",
    "before:h-8 before:w-1 before:rounded-full before:bg-[#1d8b50]",
    "before:opacity-0 before:transition-opacity before:duration-200",
    "data-[state=active]:before:opacity-100 data-[state=active]:cursor-pointer",
  ].join(" ");

  const tabs = useMemo(
    () =>
      [
        { key: "add", label: "Add Supplier" },
        { key: "info", label: "Suppliers Information" },
        { key: "estimator", label: "Emissions Estimator" },
      ] as { key: TabValue; label: string }[],
    []
  );

  const handleChange = useCallback(
    (v: string) => {
      setIsSwitching(true);
      onValueChange(v as TabValue);
    },
    [onValueChange]
  );

  const pageVariants = {
    enter: { x: prefersReducedMotion ? 0 : 16, opacity: 0 },
    center: { x: 0, opacity: 1 },
    exit: {
      x: prefersReducedMotion ? 0 : -16,
      opacity: 0,
      position: "absolute" as const,
      width: "100%",
    },
  };

  return (
    <div className="w-full">
      {/* Tabs header */}
      <Tabs value={value} onValueChange={handleChange} className="w-full">
        <TabsList className={listClass}>
          {tabs.map((t) => (
            <TabsTrigger key={t.key} value={t.key} className={triggerBase}>
              {value === t.key && (
                <motion.span
                  layoutId="active-bg"
                  className="absolute inset-0 rounded-md bg-success-soft"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 500, damping: 35 }
                  }
                />
              )}

              {value === t.key && (
                <motion.span
                  aria-hidden
                  className="absolute left-1 top-1/2 h-8 w-1 -translate-y-1/2 rounded-full bg-[#1d8b50]"
                  initial={{ scaleY: 0.7, opacity: 0.8 }}
                  animate={{ scaleY: 1, opacity: 1 }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 26 }
                  }
                />
              )}

              <span className="relative z-10">{t.label}</span>
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <div className="relative mt-6 min-h-[180px]">
        {isSwitching && <LoadingOverlay />}

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={value}
            variants={pageVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: "spring", stiffness: 420, damping: 30 }
            }
            onAnimationComplete={() => {
              setIsSwitching(false);
            }}
          >
            {value === "add" && <AddSupplierSection />}
            {value === "info" && <SupplierInfo />}
            {value === "estimator" && <EmissionsEstimator />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
});
