"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { memo } from "react";


export const PlaceholderCard = memo(function PlaceholderCard({ title }: { title: string }) {
return (
<Card>
<CardHeader>
<CardTitle>{title}</CardTitle>
</CardHeader>
<CardContent className="text-sm text-muted-foreground">
This section is intentionally left as a placeholder. Hook it to your data when ready.
</CardContent>
</Card>
);
});