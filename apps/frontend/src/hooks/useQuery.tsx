import { useState, useEffect } from "react";

export function useQuery<T>(queryFn: () => Promise<T>) {
  const [state, setState] = useState<{
    data: T | null;
    isLoading: boolean;
    isError: boolean;
  }>({
    data: null,
    isLoading: true,
    isError: false,
  });

  useEffect(() => {
    let ignore = false;

    const fetchData = async () => {
      // Ensure loading state if the hook is re-used
      setState((prev) => ({ ...prev, isLoading: true, isError: false }));

      try {
        const data = await queryFn();
        if (!ignore) {
          setState({ data, isLoading: false, isError: false });
        }
      } catch {
        if (!ignore) {
          setState({ data: null, isLoading: false, isError: true });
        }
      }
    };

    fetchData();

    return () => {
      ignore = true;
    };
  }, [queryFn]);

  return state;
}
