import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import axios from "axios";
import Cookies from "js-cookie";
import { useEffect, useState } from "react";
import { API_AUDIT, NEXT_PUBLIC_API_TOKEN } from "../cap/QuickCapAssignment";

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
  console.log("🚀 ~ CapEditModal ~ users:", users)
  const [form, setForm] = useState({
    status: data?.status,
    priority: data?.priority,
    due_at: data?.due_at ? new Date(data.due_at) : null,
    owner_id: data?.owner?.id,
    id: data?.id, // added the prop
  });
  console.log("🚀 ~ CapEditModal ~ form:", form)

    const [ownerName, setOwnerName] = useState(() => users.find(user => user.id === form.owner_id)?.name || "");
    console.log("🚀 ~ CapEditModal ~ ownerName:", ownerName)

    useEffect(() => {
      const foundName = users.find(user => user.id === form.owner_id)?.name || "";
      setOwnerName(foundName);
    }, [form.owner_id, users]);

  const [loading, setLoading] = useState(false);

  
  const submitValues = async () => {

    setLoading(true);
    try {
      const res = await axios.patch(`${API_AUDIT}/remediations/${data.id}`, form,
        {
          headers: {
            Authorization: `Bearer ${NEXT_PUBLIC_API_TOKEN}`,
          },
        }
      );
      getRemediation();
      close();
    } catch (er) {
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
            className="fixed inset-0 z-40 bg-black/40 flex items-center justify-center"
            style={{ backdropFilter: "blur(2px)" }}
            onClick={close}
            aria-modal="true"
            role="dialog"
          >
            {/* Modal Content */}
            <div
              className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative z-50"
              onClick={e => e.stopPropagation()}
            >
              <h2 className="text-lg font-semibold mb-4">Edit CAP</h2>
              <div className="flex flex-col gap-4">
                {/* Status */}
                <div>
                  <label className="text-sm font-medium">Status</label>
                  <Select
                    value={form.status}
                    onValueChange={(val) => setForm({ ...form, status: val })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select status..." />
                    </SelectTrigger>
                    <SelectContent>
                      {["In Progress", "Completed", "Pending"].map((status) => (
                        <SelectItem key={status} value={status}>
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
                    <SelectTrigger>
                      <SelectValue placeholder="Select priority..." />
                    </SelectTrigger>
                    <SelectContent>
                      {["High", "Medium", "Low"].map((priority) => (
                        <SelectItem key={priority} value={priority}>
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
                    <SelectTrigger>
                      <SelectValue placeholder="Select Owner..." />
                    </SelectTrigger>
                    <SelectContent>
                      {users.map((value) => (
                        <SelectItem key={value.id} value={value.name}>
                          {value.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Due Date */}
                <div>
                  <label className="text-sm font-medium">Due Date</label>
                  <Input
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
                  className="px-4 py-2 border rounded bg-gray-100 hover:bg-gray-200 text-gray-800"
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  onClick={submitValues}
                  disabled={loading}
                  type="submit"
                  className="px-4 py-2 rounded bg-accent hover:bg-teal-800 disabled:opacity-60"
                >
                  {loading ? "Saving..." : "Save Changes"}
                </button>
              </div>
              {/* Close button in top right */}
              <button
                type="button"
                onClick={close}
                className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 text-xl"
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
