import { BiSolidFilePdf } from "react-icons/bi";
import { MdInsertChart } from "react-icons/md";

const fileRequirements = {
  title: 'File Requirements:',
  excelCsv: {
    title: 'Excel/CSV:',
    requirements: [
      'Column A: Standard Code (e.g., "1000", "2010")',
      'Column B: Standard Title',
      'Column C: Description (optional)',
      'Column D: Domain/Category (optional)',
    ],
  },
  pdf: {
    title: 'PDF:',
    requirements: [
      'AI will extract standards automatically',
      'Works best with structured documents (IIA GIAS, ISO standards, etc.)',
      'You can review and edit extracted standards before importing',
    ],
  },
};

function FileRequirements() {
  return (
    <div className="mt-8">
      <div className="bg-[#FFF8E7] border-l-6 border-[#FBB90D] p-4">
        {/* Header */}
        <h2 className="text-xl font-bold text-gray-800 mb-4">{fileRequirements.title}</h2>

        <div className="space-y-8">
          {/* Excel/CSV Section */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded">
                <MdInsertChart size={25} />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">
                {fileRequirements.excelCsv.title}
              </h3>
            </div>

            <ul className="space-y-2 ml-10">
              {fileRequirements.excelCsv.requirements.map((requirement, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-gray-700">{requirement}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* PDF Section */}
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className=" p-2 rounded">
                <BiSolidFilePdf size={25} />
              </div>
              <h3 className="text-lg font-semibold text-gray-800">{fileRequirements.pdf.title}</h3>
            </div>

            <ul className="space-y-2 ml-10">
              {fileRequirements.pdf.requirements.map((requirement, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></span>
                  <span className="text-gray-700">{requirement}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FileRequirements;
