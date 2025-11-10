"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Edit3, Eye, Trash2 } from "lucide-react";
import { memo } from "react";

const RecordsSection = memo(function RecordsSection() {
    const records = [
        {
            id: "F-001",
            title: "Segregation of Duties Issue",
            description: "Conflicts exist with supplier vendor creation and payments.",
            owner: "J. Khan",
            due: "2025-01-01",
            priority: "High",
            status: "Open",
        },
        {
            id: "F-002",
            title: "Vendor Master Data Controls",
            description: "Missing secondary review in new vendor onboarding process.",
            owner: "A. Doe",
            due: "2025-01-01",
            priority: "Medium",
            status: "In Progress",
        },
    ];

    const PRIORITY_COLOR: Record<string, string> = {
        High: "bg-destructive text-white",
        Medium: "bg-warning text-foreground",
        Low: "bg-success text-white",
    };

    const STATUS_COLOR: Record<string, string> = {
        Open: "bg-success/20 text-success-foreground",
        "In Progress": "bg-warning/20 text-warning-foreground",
        Closed: "bg-muted",
    };

    return (
        <section className="mt-6 space-y-4 bg-white shadow-xl p-6 rounded-xl">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold tracking-wide text-black">
                    Records
                </h2>
                <div className="flex gap-2 text-xs">
                    <Badge variant="default" className="p-1.5">Findings</Badge>
                    <Badge variant="outline" className="p-1.5">Working Papers</Badge>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
                {records.map((r) => (
                    <Card
                        key={r.id}
                        className="flex flex-col justify-between p-4 hover:shadow-md transition-all"
                    >
                        <div>
                            <h3 className="text-sm font-semibold">
                                {r.id} – {r.title}
                            </h3>
                            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
                                {r.description}
                            </p>
                            <p className="text-[11px] mt-1 text-muted-foreground">
                                <span className="font-medium">Owner:</span> {r.owner} •{" "}
                                <span className="font-medium">Due:</span> {r.due}
                            </p>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                            <div className="flex gap-1">
                                <Badge className={cn("text-[10px]", STATUS_COLOR[r.status])}>
                                    {r.status}
                                </Badge>
                                <Badge className={cn("text-[10px]", PRIORITY_COLOR[r.priority])}>
                                    {r.priority}
                                </Badge>
                            </div>

                            <div className="flex gap-1.5">
                                <Button size="icon" variant="ghost">
                                    <Eye className="h-3.5 w-3.5" />
                                </Button>
                                <Button size="icon" variant="ghost">
                                    <Edit3 className="h-3.5 w-3.5" />
                                </Button>
                                <Button size="icon" variant="ghost" className="text-destructive">
                                    <Trash2 className="h-3.5 w-3.5" />
                                </Button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </section>
    );
});

export default RecordsSection;
