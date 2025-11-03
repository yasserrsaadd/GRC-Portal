'use client';

import { Database, Server, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/common";
import Connectors from "@/components/dataFoundation/dataCollection/connectors/connectors";
import DataScrapping from "@/components/dataFoundation/dataCollection/dataScrapping/dataScrapping";

const page = () => {
  const [activeTab, setActiveTab] = useState('connectors');

  return (
      <div className="w-full mb-3">
        <div className="grid grid-cols-3 gap-4 mb-3 p-3 border-2 border-border-muted rounded-xl bg-bg-2">
          <Button
            onClick={() => setActiveTab('connectors')}
            className={`rounded-xl p-4 w-full text-left transition-all ${activeTab === 'connectors'
                ? 'border-l-4 bg-primary/10 border-primary text-primary font-medium'
                : 'border-2 bg-transparent border-border-muted hover:bg-primary/5'
              }`}
          >
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5" />
              <span>Connectors</span>
            </div>
          </Button>
          <Button
            onClick={() => setActiveTab('scraping')}
            className={`rounded-xl p-4 w-full text-left transition-all ${activeTab === 'scraping'
                ? 'border-l-4 bg-primary/10 border-primary text-primary font-medium'
                : 'border-2 bg-transparent border-border-muted hover:bg-primary/5'
              }`}
          >
            <div className="flex items-center gap-2">
              <Server className="w-5 h-5" />
              <span>Data Scrapping</span>
            </div>
          </Button>
          <Button
            onClick={() => setActiveTab('ai-driven')}
            className={`rounded-xl p-4 w-full text-left transition-all ${activeTab === 'ai-driven'
                ? 'border-l-4 bg-primary/10 border-primary text-primary font-medium'
                : 'border-2 bg-transparent border-border-muted hover:bg-primary/5'
              }`}
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              <span>AI Driven</span>
            </div>
          </Button>
        </div>

        <div className="mt-5">
          {activeTab === 'connectors' ? (
            <>
              <Connectors />
            </>
          ) : activeTab === 'scraping' ? (
            <>
              <DataScrapping /> 
            </>
          ) : (
            <div>AI Driven Content</div>
          )}
        </div>
      </div>
  )
}

export default page