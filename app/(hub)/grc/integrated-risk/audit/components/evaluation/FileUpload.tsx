import { FiUploadCloud } from "react-icons/fi";


export default function FileUpload() {
  return (
    <div className="border rounded-lg flex items-center gap-2 px-3 py-2 cursor-pointer text-gray-500 hover:bg-gray-50">
      <FiUploadCloud className="w-4 h-4" />
      <span>Click to upload evidence</span>
    </div>
  );
}
