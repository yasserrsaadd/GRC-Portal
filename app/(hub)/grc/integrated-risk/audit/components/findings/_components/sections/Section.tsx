"use client";


import { memo, type PropsWithChildren } from "react";
import { Card } from "@/components/ui/card";


const Section = memo(function Section({ title, children }: PropsWithChildren<{ title: string }>) {
return (
<Card className="p-4 md:p-5">
<h2 className="mb-3 text-sm font-medium tracking-wide text-muted-foreground">{title}</h2>
<div className="grid gap-3 md:gap-4 md:grid-cols-2">{children}</div>
</Card>
);
});


export default Section;