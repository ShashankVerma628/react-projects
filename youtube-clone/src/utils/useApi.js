import { useCallback, useEffect, useState } from "react";
import { cacheKey, fetchFromAPI, readCache } from "./fetchFromAPI";

export const useApi = (endpoint, params) => {
  const key = cacheKey(endpoint, params);
  const [result, setResult] = useState(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let current = true;
    fetchFromAPI(endpoint, params).then(
      (data) => current && setResult({ key, data }),
      (error) => current && setResult({ key, error })
    );
    // Ignore a slow answer for a page the visitor has already left.
    return () => {
      current = false;
    };
    // `key` stands for endpoint + params.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, attempt]);

  const retry = useCallback(() => {
    setResult(null);
    setAttempt((n) => n + 1);
  }, []);

  const latest = result?.key === key ? result : null;
  const data = latest?.data || readCache(key);
  const error = data ? null : latest?.error;

  return { items: data?.items, error, loading: !data && !error, retry };
};
