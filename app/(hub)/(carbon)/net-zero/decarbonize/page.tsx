import DecarbonizationPlanner from "./DecarbonizationPlanner/DecarbonizationPlanner";

const DecarbonizeView: React.FC = () => {
  return (
      <div className="pb-8">
        <h1 className="text-3xl text-primary font-bold">Decarbonization Strategy Planner</h1>
        <p className="text-text-subtle text-bold mb-8">AI-powered pathway to net zero</p>
        <DecarbonizationPlanner />
      </div> 
  );
};

export default DecarbonizeView;