import ControlPerformance from './_components/ControlPerformance';
import OpenIssues from './_components/OpenIssues';
import RiskByCateg from './_components/RiskByCateg';
import TopRiskTable from './_components/TopRiskTable';

const Analytics = () => {
  return (
    <div>
      <TopRiskTable />
      <RiskByCateg />
      <div className="grid lg:grid-cols-2 gap-4  pb-20 mt-10 grid-cols-1">
        <ControlPerformance />
        <OpenIssues />
      </div>
    </div>
  );
};

export default Analytics;
