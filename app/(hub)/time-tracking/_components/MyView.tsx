import { TimeTrackingProvider } from '@/context/TimeTrackingContext';
import LogTimeEntry from './LogTimeEntry';
import MyTimeSummary from './MyTimeSummary';
import MyTimesheet from './MyTimesheet';

function MyView() {
  return (
    <TimeTrackingProvider>
      <LogTimeEntry />
      <MyTimesheet />
      <MyTimeSummary />
    </TimeTrackingProvider>
  );
}

export default MyView;
