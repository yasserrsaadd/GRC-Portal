"use client";

import { ChevronRight } from "lucide-react";
import { memo, useMemo, useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import type { EngagementItem } from "../lib/schemas/findings.schema";

type Props = { items: EngagementItem[] };

const TreeNode = memo(function TreeNode({
    node,
    level = 0,
}: {
    node: EngagementItem;
    level?: number;
}) {
    const [open, setOpen] = useState(true);
    const hasChildren = !!node.children?.length;
    const padding = 8 + level * 12;

    return (
        <div>
            <button
                type="button"
                onClick={() => hasChildren && setOpen((v) => !v)}
                className={cn(
                    "flex w-full items-center gap-2 py-1.5 text-left text-sm hover:bg-accent/50",
                    hasChildren && "cursor-pointer"
                )}
                style={{ paddingLeft: padding }}
                aria-expanded={open}
            >
                {hasChildren && (
                    <ChevronRight
                        className={cn("h-4 w-4 transition-transform", open && "rotate-90")}
                    />
                )}
                <span className="truncate">{node.title}</span>
            </button>
            {hasChildren && open && (
                <div role="group">
                    {node.children!.map((c) => (
                        <TreeNode key={c.id} node={c} level={level + 1} />
                    ))}
                </div>
            )}
        </div>
    );
});

const SidebarEngagements = memo(function SidebarEngagements({ items }: Props) {
    const flatCount = useMemo(
        () => items.reduce((acc, i) => acc + (i.children?.length ?? 0), 0),
        [items]
    );
    return (
        <ScrollArea className="h-[calc(100%-56px)]">
            <div className="p-2 text-xs text-muted-foreground">{flatCount} items</div>
            <div className="pb-4">
                {items.map((n) => (
                    <TreeNode key={n.id} node={n} />
                ))}
            </div>
        </ScrollArea>
    );
});

export default SidebarEngagements;
