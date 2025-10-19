import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const head = [
  "Criteria",
  "Level 1",
  "Level 2",
  "Level 3",
  "Level 4",
  "Level 5",
];

const RiskMatrixTable = ({ likelihood, impact }) => {
  const data = [
    {
      id: "1",
      criteria: "Likelihood",
      levels: likelihood,
    },
    {
      id: "2",
      criteria: "Impact",
      levels: impact,
    },
  ];

  const rows = data.map((item) => (
    <TableRow key={item.id}>
      <TableCell className="border border-gray-300 p-2 bg-[#EAEAEA] dark:bg-[#3d3d3d] whitespace-nowrap min-w-[100px]">
        {item.criteria}
      </TableCell>
      {Object.values(item.levels).map((level, index) => (
        <TableCell key={index} className="border border-gray-300 p-2 align-top min-w-[250px]">
          <ul className="list-disc ml-4 text-xs md:text-sm">
            {level.map((text, i) => (
              <li key={i} className="break-words whitespace-normal">
                {text}
              </li>
            ))}
          </ul>
        </TableCell>
      ))}
    </TableRow>
  ));

  return (
    <div className="w-full overflow-x-auto overflow-y-visible">
      <Table className="border-collapse border border-gray-300 min-w-[1600px] w-auto">
        <TableHeader className="bg-white dark:bg-[#3d3d3d] text-base text-center">
          <TableRow>
            {head.map((el, i) => (
              <TableHead
                key={i}
                className="border border-gray-300 bg-[#EAEAEA] dark:bg-[#3d3d3d] p-2 min-w-[120px]"
              >
                <div className="flex items-center justify-center gap-2">
                  <span className="font-medium text-xs md:text-sm">{el}</span>
                </div>
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>{rows}</TableBody>
      </Table>
    </div>
  );
};

export default RiskMatrixTable;
