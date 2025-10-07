import {
  EsgDueDiligenceIcon,
  HumanRightsDueDiligenceIcon,
  PriAlignedDueDiligenceIcon,
} from '@/public/assets/GrcIcons';
import DueDiligenceCard from './components/common/DueDiligenceCard';
import { ESGDDItems, HumanRightsItems, PRIDDItems } from '@/data/DueDiligence';

const Page = () => {
  return (
    <div className="p-5">
      <h1 className="font-bold text-accent text-2xl">Due Diligence</h1>

      <div className="flex flex-col gap-5 mt-8">
        <DueDiligenceCard
          title="PRI-Aligned Responsible Investment Due Diligence"
          link="/grc/due-diligence/pri-due-diligence"
          description="Comprehensive platform to identify and evaluate material responsible investing risks and opportunities"
          icon={PriAlignedDueDiligenceIcon}
          btnText="Start Assessment"
          items={PRIDDItems}
        />

        <DueDiligenceCard
          title="ESG Due Diligence"
          link="/grc/due-diligence/esg-due-diligence"
          description="Comprehensive platform to assess and manage third-party ESG risks."
          icon={EsgDueDiligenceIcon}
          btnText="Start Assessment"
          items={ESGDDItems}
        />

        <DueDiligenceCard
          title="Human Rights Due Diligence"
          link="/grc/due-diligence/human-rights-due-diligence"
          description="Comprehensive platform to identify and mitigate human rights risks."
          icon={HumanRightsDueDiligenceIcon}
          btnText="Start Assessment"
          items={HumanRightsItems}
        />
      </div>
    </div>
  );
};

export default Page;
