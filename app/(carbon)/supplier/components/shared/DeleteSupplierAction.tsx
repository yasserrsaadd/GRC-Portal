/* eslint-disable no-unused-vars */

"use client";

import * as React from "react";
import { FiTrash2 } from "react-icons/fi";

import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useAlertActions } from "@/context/alert-context";
import { api } from "../../lib/api";
import { invalidateSuppliers } from "../../lib/supplier-events";
import { ActionIcon } from "./ActionIcon";

type Supplier = { id: string; name: string };

export function DeleteSupplierAction({ supplier, onDeleted }: { supplier: Supplier; onDeleted?: (id: string) => void }) {
  const { addAlert } = useAlertActions();
  const [loading, setLoading] = React.useState(false);

  const confirmDelete = async () => {
    setLoading(true);
    try {
      await api.delete(`/suppliers/${supplier.id}`);
      addAlert({
        type: "success",
        title: "Deleted",
        description: `${supplier.name} has been removed.`,
        duration: 3000,
      });
      onDeleted?.(supplier.id);
      invalidateSuppliers();
    } catch (e: any) {
      addAlert({
        type: "error",
        title: "Delete failed",
        description: e?.response?.data?.message ?? "Please try again.",
        duration: 4000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <ActionIcon
          label="Delete"
          className="text-red-600 hover:text-red-700 hover:bg-red-50/60"
        >
          <FiTrash2 className="h-4 w-4" />
        </ActionIcon>
      </AlertDialogTrigger>
      <AlertDialogContent className="bg-white">
        <AlertDialogHeader>
          <AlertDialogTitle>Delete supplier {supplier.name}?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete the supplier {supplier.name}.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={loading}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={confirmDelete} disabled={loading} className="bg-red-600 hover:bg-red-700 text-white hover:text-red-50/60 transition-colors duration-200 cursor-pointer">
            {loading ? "Deleting..." : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
