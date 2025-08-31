import { useState, useEffect, useCallback } from 'react';

export interface PromiseState<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}

/**
 * Custom hook for handling a simple promise that simulates loading behavior.
 * Takes time in seconds and optional data to return.
 * 
 * @param timeInSeconds - Time to wait before resolving the promise
 * @param dataToReturn - Optional data to return when promise resolves
 * @returns Promise state and execute function
 * 
 * @example
 * ```tsx
 * const { data, loading, error, execute } = usePromise(2, "Hello World");
 * 
 * // Execute the promise
 * const handleClick = () => execute();
 * ```
 */
export function usePromise<T = any>(
  timeInSeconds: number,
  dataToReturn?: T
): PromiseState<T> & { execute: () => Promise<T> } {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  const execute = useCallback(async (): Promise<T> => {
    try {
      setLoading(true);
      setError(null);
      setData(null);

      // Simulate loading with setTimeout
      await new Promise(resolve => setTimeout(resolve, timeInSeconds * 1000));

      // Return the data
      const result = dataToReturn as T;
      setData(result);
      setLoading(false);
      
      return result;
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err));
      setError(error);
      setLoading(false);
      throw error;
    }
  }, [timeInSeconds, dataToReturn]);

  return {
    data,
    loading,
    error,
    execute
  };
}

export default usePromise;
