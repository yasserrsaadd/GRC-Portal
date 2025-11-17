import { Button } from "@/components/ui/button";

export default function Review() {
  const dummyData = [
    { type: "remove", content: 'import style from "./Button.module.scss";' },
    { type: "add", content: 'import { Icon, Icons } from "./Icon";' },
    { type: "add", content: "" },
    { type: "add", content: "interface Props extends React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> {" },
    { type: "add", content: "  className?: string;" },
    { type: "add", content: "  icon?: Icons;" },
    { type: "add", content: "  secondary?: boolean;" },
    { type: "add", content: "  size?: 'large' | 'medium' | 'small';" },
    { type: "add", content: "}" },
    { type: "add", content: "" },
    { type: "remove", content: "}: React.FunctionComponent<Props> = (" },
    { type: "add", content: "export const Button: React.FunctionComponent<Props> = ({" },
    { type: "add", content: "  children," },
    { type: "normal", content: "  className," },
    { type: "normal", content: "  icon," },
    { type: "normal", content: `  type = 'button',` },
    { type: "add", content: "  ...props" },
    { type: "add", content: "}) => {" },
  ];

  return (
    <div className="bg-background rounded-xl shadow p-4">
      {/* Header */}
      <div className="flex justify-end items-start mb-6">
        <div className="flex items-center gap-2">
          <Button className="px-3 py-1 bg-warning hover:bg-warning-hover text-white rounded-lg text-sm">
            Request Change
          </Button>
          <Button className="px-3 py-1 bg-success hover:bg-success-hover text-white rounded-lg text-sm">
            Approve
          </Button>
        </div>
      </div>

      {/* Diff Viewer */}
      <div className="text-sm font-mono border border-border-main rounded overflow-hidden">
        {dummyData.map((line, index) => {
          let bg = "";
          let prefix = " ";

          if (line.type === "add") {
            bg = "bg-success/5 text-success-active hover:bg-success-muted/80";
            prefix = "+";
          } else if (line.type === "remove") {
            bg = "bg-danger-muted/30 text-danger-active hover:bg-danger-muted/50";
            prefix = "-";
          } else {
            bg = "bg-background text-muted-foreground hover:bg-muted-foreground/20";
            prefix = " ";
          }

          return (
            <div
              key={index}
              className={`flex items-start px-4 py-1 whitespace-pre-wrap ${bg}`}
            >
              <span className="w-6 text-right mr-2">{index + 1}</span>
              <span className="w-6 text-right mr-2">{prefix}</span>
              <code className="flex-1">{line.content || " "}</code>
            </div>
          );
        })}
      </div>
    </div>
  );
}
