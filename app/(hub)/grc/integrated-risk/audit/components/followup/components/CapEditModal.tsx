import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import axios from "axios";
import { useEffect, useState } from "react";
import { API_AUDIT, NEXT_PUBLIC_API_TOKEN } from "../cap/QuickCapAssignment";
import { useAlert } from "@/context/alert-context";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import Requests from "@/lib/api";

interface Owner {
  id?: string | number;
  name?: string;
}

interface UserOption {
  id: string | number;
  name: string;
}

interface CapEditModalProps {
  close: () => void;
  data: {
    id?: string | number;
    status?: string;
    priority?: string;
    due_at?: string | Date | null;
    owner?: Owner;
  };
  users: UserOption[];
  getRemediation: () => void;
}


export default function CapEditModal({ close, data, users ,getRemediation}: CapEditModalProps) {
  const { addAlert} = useAlert();

  const [form, setForm] = useState({
    status: data?.status,
    priority: data?.priority,
    due_at: data?.due_at ? new Date(data.due_at) : null,
    owner_id: data?.owner?.id,
    id: data?.id, // added the prop
  });

  const [loading, setLoading] = useState(false);

  
  const submitValues = async () => {

    setLoading(true);
    try {
      // const res = await Requests.Audit.updateRemediation(data.id, form);
      addAlert({
        title: "CAP updated successfully!",
        type: "success",
        duration: 5000,
      });
      getRemediation();
      close();
    } catch (er) {
      addAlert({
        title: "An error occurred. Please try again.",
        type: "error",
        duration: 5000,
      });
      console.log("🚀 ~ aiFuncExposure ~ er:", er);
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    setForm({
      status: data?.status,
      priority: data?.priority,
      due_at: data?.due_at ? new Date(data.due_at) : null,
      owner_id: data?.owner?.id,
    id: data?.id,
    });
  }, [data]);

  return (
            <>
            {/* Modal Backdrop */}
          <div
            className="fixed inset-0 z-40 bg-overlay flex items-center justify-center"
            onClick={close}
            aria-modal="true"
            role="dialog"
          >
            {/* Modal Content */}
            <div
              className="bg-page rounded-lg shadow-lg p-6 w-full max-w-md relative z-50"
              onClick={e => e.stopPropagation()}
            >
              <h2 className="text-lg font-semibold mb-4">Edit CAP</h2>
              <div className="grid grid-cols-2 gap-4">
                {/* Status */}
                <div>
                  <label className="text-sm font-medium">Status</label>
                  <Select 
                    value={form.status}
                    onValueChange={(val) => setForm({ ...form, status: val })}
                  >
                    <SelectTrigger className="w-full bg-section border-strong">
                      <SelectValue placeholder="Select status..." />
                    </SelectTrigger>
                    <SelectContent className="bg-page border-strong">
                      {["In Progress", "Completed", "Pending"].map((status) => (
                        <SelectItem className="bg-page" key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Priority */}
                <div>
                  <label className="text-sm font-medium">Priority</label>
                  <Select
                    value={form.priority}
                    onValueChange={(val) => setForm({ ...form, priority: val })}
                  >
                    <SelectTrigger className="w-full bg-section border-strong">
                      <SelectValue placeholder="Select priority..." />
                    </SelectTrigger>
                    <SelectContent className="bg-page border-strong">
                      {["High", "Medium", "Low"].map((priority) => (
                        <SelectItem className="bg-page" key={priority} value={priority}>
                          {priority}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium">
                    Owner
                  </label>
                  <Select
                    // value={ownerName || ''}
                    onValueChange={(val) => setForm({ ...form, owner_id: val })}
                  >
                    <SelectTrigger className="w-full bg-section border-strong">
                      <SelectValue placeholder="Select Owner..." />
                    </SelectTrigger>
                    <SelectContent className="bg-page border-strong">
                      {users.map((value) => (
                        <SelectItem className="bg-page" key={value.id} value={value.name}>
                          {value.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Due Date */}
                <div>
                  <label className="text-sm font-medium">Due Date</label>
                  <Input className="w-full bg-section border-strong"
                    type="date"
                    value={form.due_at ? form.due_at.toISOString().split('T')[0] : ''}
                    onChange={(e) => setForm({ ...form, due_at: new Date(e.target.value) })}
                  />
                </div>
              </div>

              {/* Buttons */}
              <div className="flex justify-end gap-2 mt-6">
                <button
                  type="button"
                  onClick={close}
                  className="px-4 py-2 border rounded border-strong cursor-pointer"
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  onClick={submitValues}
                  disabled={loading}
                  type="submit"
                  className="px-4 py-2 rounded bg-accent flex cursor-pointer"
                >
                  {loading ? <> <LoadingSpinner /> Saving...</> : "Save Changes"}
                </button>
              </div>
              {/* Close button in top right */}
              <button
                type="button"
                onClick={close}
                className="absolute top-2 right-2 text-xl cursor-pointer"
                aria-label="Close"
                tabIndex={0}
              >
               close
              </button>
            </div>
          </div>
          </>
  );
}
