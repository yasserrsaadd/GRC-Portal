import type React from "react";
import { BiTrash } from "react-icons/bi";

interface DeleteAndConfirmBtnsWithIconProps {
  isDeleteOpen: boolean;
  setIsDeleteOpen: (open: boolean) => void;
  isDeleting: boolean;
  handleDelete: () => void;
}


const DeleteAndConfirmBtnsWithIcon: React.FC<DeleteAndConfirmBtnsWithIconProps> = ({
  isDeleteOpen,
  setIsDeleteOpen,
  isDeleting,
  handleDelete,
}) => {
  return (
    <div>
      <div className="flex gap-3">
        {isDeleteOpen && (
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-lg"
            onClick={() => setIsDeleteOpen(false)}
            type="button"
          >
            Cancel
          </button>
        )}
        {isDeleteOpen ? (
          <button
            disabled={isDeleting}
            className={`flex items-center gap-2 font-bold px-4 py-2 rounded-lg ${
              isDeleting ? "opacity-50 cursor-not-allowed" : ""
            }`}
            onClick={handleDelete}
            type="button"
          >
            {isDeleting ? (
              <>
                Deleting... 
              </>
            ) : (
              <>
                <BiTrash size={16} />
                Confirm Delete
              </>
            )}
          </button>
        ) : (
          <button
            className="flex items-center gap-2 font-bold px-4 py-2 rounded-lg"
            onClick={() => setIsDeleteOpen(true)}
            type="button"
          >
            <BiTrash size={16} />
            {/* Delete */}
          </button>
        )}

        {/* Cancel Delete Button */}
      </div>
    </div>
  );
};

export default DeleteAndConfirmBtnsWithIcon;
