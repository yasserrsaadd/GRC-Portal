import { TableCell, TableRow } from '@/components/ui/table';
import { getRiskScoreLevel, RiskScoreBadge, TrendIndicator } from './utls';

interface TopRiskRowProps {
  item: ITopRisks;
  i: number;
}

const TopRiskRow = ({ item, i }: TopRiskRowProps) => {
  const scoreLevel = getRiskScoreLevel(item.residualRisk);

  return (
    <TableRow key={i} className='border-border-muted'>
      <TableCell className="font-medium">{item.event}</TableCell>
      <TableCell>
        {scoreLevel ? <RiskScoreBadge level={scoreLevel} /> : <span className="text-muted-foreground">N/A</span>}
      </TableCell>
      <TableCell>
        <TrendIndicator trend={item.trend} />
      </TableCell>
    </TableRow>
  );
};

export default TopRiskRow;
