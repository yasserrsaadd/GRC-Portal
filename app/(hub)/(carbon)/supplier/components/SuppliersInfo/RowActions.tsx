/* eslint-disable no-unused-vars */
// components/suppliers/RowActionsInline.tsx
"use client";

import dynamic from "next/dynamic";
import * as React from "react";
import type { Supplier } from "../../lib/types";



const SendEmailAction = dynamic(() => import("../shared/SendEmailAction").then(m => m.SendEmailAction), { ssr: false });
const EditSupplierAction = dynamic(() => import("../shared/EditSupplierAction").then(m => m.EditSupplierAction), { ssr: false });
const DeleteSupplierAction = dynamic(() => import("../shared/DeleteSupplierAction").then(m => m.DeleteSupplierAction), { ssr: false });

export default React.memo(function RowActions({
  supplier,
  onUpdated,
  onDeleted,
}: {
  supplier: Supplier;
  onUpdated?: (s: Supplier) => void;
  onDeleted?: (id: string) => void;
}) {
  return (
    <div className="flex items-center gap-2">
      <SendEmailAction supplier={supplier} />
      <EditSupplierAction supplier={supplier} onUpdated={onUpdated} />
      <DeleteSupplierAction supplier={supplier} onDeleted={onDeleted} />
    </div>
  );
});
