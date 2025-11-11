"use client";
import { Button } from "@/components/ui/button";
import { MoveRight, RefreshCw, Settings2, Upload } from "lucide-react";
import { memo } from "react";


const MatrixToolbar = memo(function MatrixToolbar() {
return (
<div className="flex flex-wrap items-center gap-2">
<Button variant="outline" size="sm" className="gap-2"><Upload className="h-4 w-4"/>Export</Button>
<Button variant="outline" size="sm" className="gap-2"><MoveRight className="h-4 w-4"/>Copy to Tenant</Button>
<Button variant="outline" size="sm" className="gap-2"><RefreshCw className="h-4 w-4"/>Reset Default</Button>
<Button size="sm" className="gap-2"><Settings2 className="h-4 w-4"/>Configure Fields</Button>
</div>
);
});


export default MatrixToolbar;