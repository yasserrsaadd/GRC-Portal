import LogTimeEntry from './LogTimeEntry';
import MyTimesheet from './MyTimesheet';
import MyTimeSummary from './MyTimeSummary';

function MyView() {
  return (
    <div className="pt-8">
      <LogTimeEntry />
      <MyTimesheet />
      <MyTimeSummary />
    </div>
  );
}

export default MyView;
