import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const head = [
  "Likelihood | impact",
  "Insignificant (1)",
  "Minor (2)",
  "Moderate (3)",
  "Major (4)",
  "Catastrophic (5)",
];

// Almost Certain (5)
// Likely (4)
// Possible (3)
// Unlikely (2)
// Rare (1)

const data = [
  {
    id: "1",
    likelihood: "Almost Certain (5)",
    insignificant: "Medium (5)",
    minor: "High (10)",
    moderate: "High (15)",
    major: "Extreme (20)",
    catastrophic: "Extreme (25)",
  },
  {
    id: "2",
    likelihood: "Likely (4)",
    insignificant: "Medium (4)",
    minor: "Medium (8)",
    moderate: "High (12)",
    major: "High (16)",
    catastrophic: "Extreme (20)",
  },
  {
    id: "3",
    likelihood: "Possible (3)",
    insignificant: "Low (3)",
    minor: "Medium (6)",
    moderate: "Medium (9)",
    major: "High (12)",
    catastrophic: "High (15)",
  },
  {
    id: "4",
    likelihood: "Unlikely (2)",
    insignificant: "Low (2)",
    minor: "Low (4)",
    moderate: "Medium (6)",
    major: "Medium (8)",
    catastrophic: "High (10)",
  },
  {
    id: "5",
    likelihood: "Rare (1)",
    insignificant: "Low (1)",
    minor: "Low (2)",
    moderate: "Low (3)",
    major: "Medium (4)",
    catastrophic: "High (5)",
  },
];
const RiskLevelMatrixTable = () => {
  const rows = data.map((item) => {
    return (
      <TableRow
        key={item.id}
        className="bg-white dark:bg-[#3d3d3d] text-sm border-gray-300"
      >
        <TableCell className="bg-[#EAEAEA] dark:bg-[#3d3d3d] p-2 text-center whitespace-nowrap">
          {item.likelihood}
        </TableCell>
        <TableCell className="p-2 text-center whitespace-nowrap">{item.insignificant}</TableCell>
        <TableCell className="p-2 text-center whitespace-nowrap">{item.minor}</TableCell>
        <TableCell className="p-2 text-center whitespace-nowrap">{item.moderate}</TableCell>
        <TableCell className="p-2 text-center whitespace-nowrap">{item.major}</TableCell>
        <TableCell className="p-2 text-center whitespace-nowrap">{item.catastrophic}</TableCell>
      </TableRow>
    );
  });
  return (
    <div className="w-full overflow-x-auto">
      <Table className="border border-gray-300 min-w-[800px]">
        <TableHeader className="border-b-2 border-gray-300 bg-white dark:bg-[#3d3d3d] pb-6 text-base text-center">
          <TableRow>
            {head.map((el, i) => (
              <TableHead key={i} className="bg-[#EAEAEA] dark:bg-[#3d3d3d] p-2 border-r border-gray-300 last:border-r-0 whitespace-nowrap">
                <div className="flex items-center justify-center gap-2">
                  <span className="font-medium">{el}</span>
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

export default RiskLevelMatrixTable;
