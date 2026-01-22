import { useEffect, useState, useCallback } from "react";

export default function useApi(requestFn, { autoFetch = true } = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const execute = useCallback(
    async (...params) => {
      setLoading(true);
      setError(null);

      try {
        const res = await requestFn(...params);
        setData(res.data);
        return res.data;
      } catch (err) {
        setError(err.response?.data || err.message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [requestFn]
  );

  useEffect(() => {
    if (autoFetch) execute();
  }, [execute, autoFetch]);

  return { data, loading, error, execute };
}
