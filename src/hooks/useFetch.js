import { useCallback, useEffect, useState } from "react";
import { errorMessage } from "../services/api";

// Loads a list from the API. `request` must be stable (module-level function
// or wrapped in useCallback).
const useFetch = (request) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(
    async (isCurrent = () => true) => {
      setLoading(true);
      setError("");
      try {
        const res = await request();
        if (isCurrent()) setData(res.data);
      } catch (err) {
        if (isCurrent()) setError(errorMessage(err, "Unable to load data."));
      } finally {
        if (isCurrent()) setLoading(false);
      }
    },
    [request]
  );

  useEffect(() => {
    let active = true;
    load(() => active);
    return () => {
      active = false;
    };
  }, [load]);

  return { data, loading, error, reload: () => load() };
};

export default useFetch;
