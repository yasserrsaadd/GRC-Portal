"use client";

import { Button } from "@/components/common";
import { useState } from "react";
import CreatConnection from "./CreatConnection";
import ShowConnectors from "./ShowConnectors";

const Connectors = () => {
    const [activeButton, setActiveButton] = useState<'create' | 'show'>('create');
    
    return (
        <div className="w-full mb-3">
            <div className="grid grid-cols-2 gap-2 mb-3 border-b-2 border-border-muted pb-4">
                <Button
                    onClick={() => setActiveButton('create')}
                    className={`rounded-xl p-2 w-full text-center transition-all border-primary font-medium ${activeButton === 'create'
                            ? 'bg-primary text-white'
                            : 'bg-primary/10 text-primary'
                        }`}
                >
                    Create Connection
                </Button>
                <button
                    onClick={() => setActiveButton('show')}
                    className={`rounded-xl p-2 w-full text-center transition-all border-2 border-border-muted font-medium ${activeButton === 'show'
                            ? 'bg-primary text-white'
                            : 'bg-primary/10 text-primary'
                        }`}
                >
                    Show Connections
                </button>
            </div>
            
            {/* Render the appropriate component based on active button */}
            <div className="mt-4">
                {activeButton === 'create' && <CreatConnection />}
                {activeButton === 'show' && <ShowConnectors />}
            </div>
        </div>
    )
}

export default Connectors