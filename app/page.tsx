'use client';
import { Button } from '@/components/ui/button';
import { useAlert } from '@/context/alert-context';

export default function Home() {
  const { addAlert, updateAlert, clearAlerts } = useAlert();

  const success = () => {
    addAlert({
      type: 'success',
      title: 'Success!',
      description: 'Operation completed successfully.',
      // omit duration => persistent by default
    });
  };

  const errorPersistent = () => {
    addAlert({
      type: 'error',
      title: 'Something went wrong',
      description: 'Please retry or contact support.',
      duration: null, // explicit persistent (same as omitted)
    });
  };

  const withAction = () => {
    addAlert({
      type: 'info',
      title: 'Update available',
      description: 'A new version is ready.',
      action: (
        <button
          onClick={() => {
            // your action
            clearAlerts('info');
          }}
          style={{
            fontSize: 12,
            padding: '6px 10px',
            borderRadius: 6,
            background: '#2563eb',
            color: 'white',
            border: 0,
            cursor: 'pointer',
          }}
        >
          Update now
        </button>
      ),
      // e.g., auto-dismiss after 5s:
      // duration: 5000,
    });
  };

  const loadingThenSuccess = async () => {
    const id = addAlert({
      type: 'info',
      title: 'Loading...',
      description: 'Processing your request.',
      duration: null, // keep visible until we flip it
    });

    setTimeout(() => {
      updateAlert(id, {
        type: 'success',
        title: 'Completed!',
        description: 'Your request has been processed.',
        duration: 4000, // now auto-dismiss
      });
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-80px)]">
      <h1 className="text-4xl font-bold mb-4">Welcome to My Next.js App!</h1>
      <p className="text-lg text-gray-600 mb-8">This is a refactored project with Shadcn UI.</p>
      <div style={{ display: 'grid', gap: 8 }}>
        <Button onClick={success}>Show success</Button>
        <Button onClick={errorPersistent}>Show error (persistent)</Button>
        <Button onClick={withAction}>Show info with action</Button>
        <Button onClick={loadingThenSuccess}>Loading → Success</Button>
        <Button onClick={() => clearAlerts()}>Clear all</Button>
      </div>
    </div>
  );
}
