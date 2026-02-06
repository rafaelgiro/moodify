import { useCallback, useState } from "react";

type MutationStatus = "idle" | "loading" | "success" | "error";

type MutationFn<TResponse, TVariables> = (
  variables: TVariables,
) => Promise<TResponse>;

type UseMutationOptions<TResponse, TVars> = {
  onSuccess?: (data: TResponse, variables: TVars) => void;
  onError?: (error: unknown, variables: TVars) => void;
};

type UseMutationResult<TResponse, TVars> = {
  mutate: (variables: TVars) => Promise<TResponse>;
  status: MutationStatus;
  data: TResponse | null;
  error: unknown;
  isIdle: boolean;
  isLoading: boolean;
  isSuccess: boolean;
  isError: boolean;
};

export function useMutation<TResponse = unknown, TVars = void>(
  mutationFn: MutationFn<TResponse, TVars>,
  options: UseMutationOptions<TResponse, TVars> = {},
): UseMutationResult<TResponse, TVars> {
  const [status, setStatus] = useState<MutationStatus>("idle");
  const [data, seTResponse] = useState<TResponse | null>(null);
  const [error, setError] = useState<unknown>(null);

  const mutate = useCallback(
    async (variables: TVars): Promise<TResponse> => {
      setStatus("loading");
      setError(null);

      try {
        const result = await mutationFn(variables);

        seTResponse(result);
        setStatus("success");

        options.onSuccess?.(result, variables);

        return result;
      } catch (err) {
        setError(err);
        setStatus("error");

        options.onError?.(err, variables);

        throw err;
      }
    },
    [mutationFn, options],
  );

  return {
    mutate,
    status,
    data,
    error,
    isIdle: status === "idle",
    isLoading: status === "loading",
    isSuccess: status === "success",
    isError: status === "error",
  };
}
