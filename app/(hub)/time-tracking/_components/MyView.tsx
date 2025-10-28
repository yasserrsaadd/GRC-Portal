import { TimeTrackingProvider } from '@/context/TimeTrackingContext';
import LogTimeEntry from './LogTimeEntry';
import MyTimesheet from './MyTimesheet';
import MyTimeSummary from './MyTimeSummary';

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
