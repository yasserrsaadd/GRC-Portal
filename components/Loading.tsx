import { PiSpinnerLight } from 'react-icons/pi';

const Loading = () => {
  return (
    <div className="my-5" role="status" aria-live="polite">
      <PiSpinnerLight className="animate-spin text-3xl mx-auto text-secondary-300" aria-hidden="true" />
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export default Loading;

