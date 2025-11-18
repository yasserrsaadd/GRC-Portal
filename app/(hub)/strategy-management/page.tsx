import Overview from './components/overview';
import { StrategyContextProvider } from './context';

export default function StrategyManagementPage() {
  return (
    <StrategyContextProvider>
      <Overview />
    </StrategyContextProvider>
  )
}
