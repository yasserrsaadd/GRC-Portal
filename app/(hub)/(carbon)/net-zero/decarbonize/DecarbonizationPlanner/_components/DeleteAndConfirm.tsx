"use client";

import Requests from "@/lib/api/index";
import {Spinner} from "@/components/ui/spinner";
import { useState } from "react";
import { FaTrash } from "react-icons/fa";
import { Button } from "@/components/ui/button";

interface Strategy {
  id: string | number;
  [key: string]: any;
}

interface DeleteAndConfirmProps {
  st: Strategy;
  loading: boolean;
  getOldStrategies: () => void;
  handleDeleteStrategy?: (strategyIds: (string | number)[]) => Promise<void>;
}

const DeleteAndConfirm: React.FC<DeleteAndConfirmProps> = ({ 
  st, 
  loading, 
  getOldStrategies 
}) => {
  const [isDelete, setIsDelete] = useState(false);
  const [isDeleteLoad, setIsDeleteLoad] = useState(false);

  const handleDeleteStrategy = async (strategyId: (string | number)[]) => {
    setIsDeleteLoad(true);
    try {
      await Requests.Decarbonization.strategiesBulkDelete({strategy_ids: strategyId});
      getOldStrategies();
    } catch (error) {
    } finally {
      setIsDeleteLoad(false);
      setIsDelete(false);
    }
  };

  return (
    <div>
      {!isDelete ? (
        <Button
          variant="outline"
          size="icon"
          disabled={loading || isDeleteLoad}
          onClick={() => setIsDelete(true)}
          className={`border-2 border-bg-5 w-9 h-9 rounded-lg ${
            loading || isDeleteLoad ? "cursor-not-allowed" : ""
          }`}
        >
          <FaTrash className="text-danger" size={19} />
        </Button>
      ) : (
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            disabled={isDeleteLoad || loading}
            onClick={() => handleDeleteStrategy([st.id])}
            className={`border-2 px-3 h-9 rounded-lg flex items-center gap-1 ${
              loading || isDeleteLoad ? "cursor-not-allowed bg-bg-2" : ""
            }`}
          >
            Confirm <FaTrash className="text-danger" size={19} />
            {isDeleteLoad && <Spinner />}
          </Button>
          <Button
            variant="outline"
            onClick={() => setIsDelete(false)}
            className="border-2 px-3 h-9 rounded-lg"
          >
            Cancel
          </Button>
        </div>
      )}
    </div>
  );
};

export default DeleteAndConfirm;