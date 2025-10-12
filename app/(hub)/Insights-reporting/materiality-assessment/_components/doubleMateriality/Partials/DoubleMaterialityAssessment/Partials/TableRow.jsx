import {
  TableCell,
  TableRow,
} from "@/components/ui/table"

export default function TableRow({ item }) {
  return (
    <TableRow
      key={item.id}
      className={cx({
        "bg-[#07838F1A]": selection.includes(item.id),
      })}
      style={{ textAlign: "center", fontWeight: "bold", color: "#626364" }}
    >
      <TableCell>
        <Checkbox
          checked={selection.includes(item.id)}
          onChange={() => toggleRow(item.id)}
          color="#07838F"
        />
      </TableCell>
      <TableCell>{item.name}</TableCell>
      <TableCell>{item.Category}</TableCell>
      <TableCell>
        <Input
          value={item.Impact_Score}
          onChange={(e) =>
            handleScoreInputChange(item.id, "Impact_Score", e.target.value)
          }
        />
      </TableCell>
      <TableCell>
        <Input
          value={item.Financial_Score}
          onChange={(e) =>
            handleScoreInputChange(item.id, "Financial_Score", e.target.value)
          }
        />
      </TableCell>
      <TableCell className="flex justify-center text-md">
        <span
          className={`flex justify-center items-center p-1 rounded w-1/2 text-center ${item.Priority === "High"
              ? "bg-red-400 text-red-900"
              : item.Priority === "Medium"
                ? "bg-yellow-400 text-yellow-900 px-2"
                : "bg-green-400"
            }`}
        >
          {propertyLevelMap[item.Priority]}
        </span>
      </TableCell>
    </TableRow>
  );
}
