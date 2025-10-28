import { Button } from "@/components/common";
import { useState } from "react";
import { FaRegFolder } from "react-icons/fa";
import { MdAttachment } from "react-icons/md";
import { TbWorldSearch } from "react-icons/tb";
import UrlScrapping from "./urlSrapping/urlScrapping";
import WebScrapping from "./webScrapping/webScrapping";

const DataScrapping = () => {
    const [activeMethod, setActiveMethod] = useState<'url' | 'web' | 'internal'>('url');


    return (
        <>
        <div className="grid grid-cols-3 gap-4 mb-3 p-3 border-2 border-border-muted rounded-xl bg-bg-2">
                <Button
                    onClick={() => setActiveMethod('url')}
                    className={`rounded-xl p-4 w-full text-left transition-all ${activeMethod === 'url'
                        ? ' bg-primary/10 border-primary text-primary font-medium'
                        : 'border-2 bg-transparent border-border-muted hover:bg-primary/5'
                    }`}
                >
                    <div className="flex items-center gap-2">
                        <MdAttachment size={23} />
                        <span>URL</span>
                    </div>
                </Button>
                <Button
                    onClick={() => setActiveMethod('web')}
                    className={`rounded-xl p-4 w-full text-left transition-all ${activeMethod === 'web'
                        ? ' bg-primary/10 border-primary text-primary font-medium'
                        : 'border-2 bg-transparent border-border-muted hover:bg-primary/5'
                    }`}
                >
                    <div className="flex items-center gap-2">
                    <TbWorldSearch size={23} />
                        <span>Web</span>
                    </div>
                </Button>
                <Button
                    onClick={() => setActiveMethod('internal')}
                    className={`rounded-xl p-4 w-full text-left transition-all ${activeMethod === 'internal'
                        ? ' bg-primary/10 border-primary text-primary font-medium'
                        : 'border-2 bg-transparent border-border-muted hover:bg-primary/5'
                    }`}
                >
                    <div className="flex items-center gap-2">
                    <FaRegFolder size={23} />
                        <span>Internal Files</span>
                    </div>
                </Button>
            </div>

        {activeMethod === 'url' && (
            <>
                {/* Render URL scrapping component here */}
                {/* Example: <UrlScrapping /> */}
                <UrlScrapping />
            </>
        )}
        {activeMethod === 'web' && (
            <div>
                {/* Render Web scrapping component here */}
                <WebScrapping />
            </div>
        )}
        {activeMethod === 'internal' && (
            <div>
                {/* Render Internal Files scrapping component here */}
                Internal Files Scrapping Content
            </div>
        )}
        </>
    )
}

export default DataScrapping