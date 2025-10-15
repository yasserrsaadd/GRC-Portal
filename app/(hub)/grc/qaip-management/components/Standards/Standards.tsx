import Guide from '../common/Guide';
import ProgressBar from './ProgressBar';
import StandardsBoard from './StandardsBoard';
import StandardsTable from './StandardsTable';

function Standards() {
  return (
    <div className="bg-white dark:bg-[#161616] p-4 border border-subtle rounded-md">
      <Guide title="Mapping Progress" />
      <StandardsBoard />
      <StandardsTable />
      <div className="max-w-[400px] mx-auto">
        <ProgressBar completed={30} total={52} />
      </div>
    </div>
  );
}

export default Standards;
