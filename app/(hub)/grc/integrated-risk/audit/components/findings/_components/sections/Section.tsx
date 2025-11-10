"use client";


import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { memo, type PropsWithChildren } from "react";


const Section = memo(function Section({ title, children, form }: PropsWithChildren<{ title: string, form?: any }>) {
    return (
        <Card className="p-4 md:p-5 border-none bg-white">
            <div className="flex items-center justify-between">
                <h2 className="mb-3 text-xl font-semibold tracking-wide text-black">{title}</h2>
                <div className="flex items-center justify-end gap-2">
                    <Button type="reset" variant={'outline'} className="bg-yellow-500 text-white px-8"  onClick={() => form?.reset()}>
                        Clear
                    </Button>
                    <Button type="submit" variant={'default'} className="px-8">Save</Button>
                </div>
            </div>
            <div className="grid gap-3 md:gap-4">{children}</div>
        </Card>
    );
});


export default Section;