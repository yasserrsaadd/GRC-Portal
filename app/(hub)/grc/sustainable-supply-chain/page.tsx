import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import data from '@/data/SustinableSupplyChainData.json';
import { getIcon, type IconKey } from '@/data/sustinableSupplyChainiconMap';
import FrameWorkCard from '../../../../components/sustainableSupplyChain/main/frameWorkCard';
import SustinableSupplyChainReporting from '../../../../components/sustainableSupplyChain/Report/sustinableSupplyChainReporting';

const SustinableSupplyChain = () => {
  return (
    <div>
      <Tabs defaultValue="Assessment" className="w-full">
        <TabsList className='grid grid-cols-2 gap-4 w-full border-2 p-3 h-full'>
          <TabsTrigger
            className="w-full text-xl p-3"
            value="Assessment"
          >
            Assessment
          </TabsTrigger>
          <TabsTrigger
            className="w-full p-3 text-xl"
            value="Reporting"
          >
            Reporting
          </TabsTrigger>
        </TabsList>
        <br />
        <TabsContent value="Assessment">
          <div className="grid grid-cols-1 gap-6 py-6">
            {
              data.frameworks.map((fromwork, idx) => (
                <FrameWorkCard key={idx} framework={fromwork} />
              ))
            }

          </div>
          <div className="border-2 rounded-xl p-5">
            <h5 className="font-bold text-2xl">
              Key Platform Features
            </h5>
            <div className="flex max-md:flex-col justify-between mt-4 bg- p-4 rounded-lg">
              <div>
                {data.platformFeatures.map(({iconKey,label}, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-primary mb-2 last:mb-0"
                  >
                      {getIcon(iconKey as IconKey)}
                    <span className="text-lg max-md:text-start text-primary">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="Reporting">
          <SustinableSupplyChainReporting />
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default SustinableSupplyChain
// data-[state=inactive]:bg-[#FFFFFF] data-[state=inactive]:rounded-lg data-[state=inactive]:border-[#E8E7EA] data-[state=inactive]:border-2