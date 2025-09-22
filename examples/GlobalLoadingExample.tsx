'use client';

import { useGlobalLoadingStore } from '@/lib/stores/globalLoadingStore';
import { useAuthStore } from '@/lib/stores/authStore';
import { useUsersStore } from '@/lib/stores/usersStore';

export function GlobalLoadingExample() {
  const {
    setLoading,
    startTask,
    endTask,
    clearAllTasks,
    updateMessage
  } = useGlobalLoadingStore();

  const { fetchCurrentUser } = useAuthStore();
  const { fetchUsers } = useUsersStore();

  // Example: Simple loading control
  const handleSimpleLoading = async () => {
    setLoading(true, 'Fetching data...');

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 3000));
      console.log('Data fetched successfully!');
    } finally {
      setLoading(false);
    }
  };

  // Example: Multiple tasks loading
  const handleMultipleTasksLoading = async () => {
    try {
      // Start first task
      startTask('users', 'Loading users...');

      // Start second task after 1 second
      setTimeout(() => {
        startTask('profile', 'Loading profile...');
      }, 1000);

      // Simulate users loading (3 seconds)
      setTimeout(() => {
        updateMessage('Processing users data...');
      }, 1500);

      setTimeout(() => {
        endTask('users');
        updateMessage('Loading profile data...');
      }, 3000);

      // Simulate profile loading (2 seconds after users start)
      setTimeout(() => {
        updateMessage('Finalizing profile...');
      }, 4000);

      setTimeout(() => {
        endTask('profile');
      }, 5000);

    } catch (error) {
      clearAllTasks();
      console.error('Error during loading tasks:', error);
    }
  };

  // Example: Real API calls with loading
  const handleRealApiCalls = async () => {
    const { accessToken } = useAuthStore.getState();

    if (!accessToken) {
      alert('Please login first');
      return;
    }

    try {
      startTask('current-user', 'Fetching current user...');
      await fetchCurrentUser();
      endTask('current-user');

      startTask('all-users', 'Fetching all users...');
      await fetchUsers(accessToken);
      endTask('all-users');

      console.log('All data loaded successfully!');
    } catch (error) {
      clearAllTasks();
      console.error('Failed to load data:', error);
    }
  };

  // Example: Simulating app initialization
  const handleAppInitialization = async () => {
    try {
      startTask('init', 'Initializing application...');
      await new Promise(resolve => setTimeout(resolve, 1000));

      updateMessage('Loading user preferences...');
      await new Promise(resolve => setTimeout(resolve, 1500));

      updateMessage('Setting up dashboard...');
      await new Promise(resolve => setTimeout(resolve, 1000));

      updateMessage('Almost ready...');
      await new Promise(resolve => setTimeout(resolve, 800));

      endTask('init');
      console.log('App initialized!');
    } catch (error) {
      clearAllTasks();
      console.error('Initialization failed:', error);
    }
  };

  return (
    <div className="p-6 space-y-4 max-w-md">
      <h2 className="text-xl font-semibold mb-4">Global Loading Examples</h2>

      <div className="space-y-3">
        <button
          onClick={handleSimpleLoading}
          className="w-full p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Simple Loading (3s)
        </button>

        <button
          onClick={handleMultipleTasksLoading}
          className="w-full p-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          Multiple Tasks Loading (5s)
        </button>

        <button
          onClick={handleRealApiCalls}
          className="w-full p-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
        >
          Real API Calls
        </button>

        <button
          onClick={handleAppInitialization}
          className="w-full p-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
        >
          App Initialization (4s)
        </button>

        <button
          onClick={clearAllTasks}
          className="w-full p-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
        >
          Clear All Loading
        </button>
      </div>

      <div className="mt-6 p-4 bg-gray-50 rounded-lg text-sm">
        <h3 className="font-semibold mb-2">How to use in your components:</h3>
        <pre className="text-xs overflow-x-auto">
          {`// Import the store
            import { useGlobalLoadingStore } from '@/lib/stores/globalLoadingStore';

            // In your component
            const { setLoading, startTask, endTask } = useGlobalLoadingStore();

            // Simple usage
            setLoading(true, 'Loading...');
            // ... do work
            setLoading(false);

            // Advanced usage (recommended)
            startTask('my-task', 'Doing something...');
            // ... do work
            endTask('my-task');`}
        </pre>
      </div>
    </div>
  );
}