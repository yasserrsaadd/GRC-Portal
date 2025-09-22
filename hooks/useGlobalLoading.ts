import { useGlobalLoadingStore } from '@/lib/stores/globalLoadingStore';
import { useCallback } from 'react';

/**
 * Custom hook for easier global loading management
 */
export function useGlobalLoading() {
  const store = useGlobalLoadingStore();

  // Wrapper for async operations with loading
  const withLoading = useCallback(
    async <T>(
      operation: () => Promise<T>,
      options?: {
        message?: string;
        taskId?: string;
      }
    ): Promise<T> => {
      const { message = 'Loading...', taskId } = options || {};

      try {
        if (taskId) {
          store.startTask(taskId, message);
        } else {
          store.setLoading(true, message);
        }

        const result = await operation();
        return result;
      } finally {
        if (taskId) {
          store.endTask(taskId);
        } else {
          store.setLoading(false);
        }
      }
    },
    [store]
  );

  // Wrapper for multiple parallel operations
  const withParallelLoading = useCallback(
    async <T>(
      operations: Array<{
        operation: () => Promise<T>;
        taskId: string;
        message?: string;
      }>
    ): Promise<T[]> => {
      const promises = operations.map(async ({ operation, taskId, message }) => {
        try {
          store.startTask(taskId, message || 'Loading...');
          const result = await operation();
          return result;
        } finally {
          store.endTask(taskId);
        }
      });

      return Promise.all(promises);
    },
    [store]
  );

  return {
    ...store,
    withLoading,
    withParallelLoading,
  };
}