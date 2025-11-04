import { TimeTrackingProvider } from '@/context/TimeTrackingContext';
import LogTimeEntry from './LogTimeEntry';
import MyTimeSummary from './MyTimeSummary';
import MyTimesheet from './MyTimesheet';

function MyView() {
  return (
    <TimeTrackingProvider>
      <div className="pt-8">
        <LogTimeEntry />
        <MyTimesheet />
        <MyTimeSummary />
      </div>
    </TimeTrackingProvider>
  );
}

export default MyView;
