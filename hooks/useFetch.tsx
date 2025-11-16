import Requests from '@/lib/api';
import { useEffect, useState } from 'react';
import type { IRequests } from '../lib/types/request.types';

// Extract service and method names as union types from IRequests
type ServiceName = keyof IRequests;
type MethodName<S extends ServiceName> = keyof IRequests[S];

interface UseCustomRequestResult<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}

function useCustomRequest<
  S extends ServiceName,
  M extends MethodName<S>,
  T = any
>(
  service: S,
  method: M,
  params: any[] = [],
  deps: any[] = []
): UseCustomRequestResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!service || !method) return;

    let canceled = false;
    setIsLoading(true);
    setError(null);

    async function makeRequest() {
      try {
        // Cast the method to a callable function
        const fn = Requests[service][method] as (...args: any[]) => Promise<T>;
        const response = await fn(...params);
        if (!canceled) {
          setData(response);
          setIsLoading(false);
        }
      } catch (err: any) {
        if (!canceled) {
          setError(err?.message ?? 'Request error');
          setIsLoading(false);
        }
        return err
      }
    }

    makeRequest();

    return () => {
      canceled = true;
    };
  }, [service, method, ...deps]);

  return { data, isLoading, error };
}

export default useCustomRequest;
