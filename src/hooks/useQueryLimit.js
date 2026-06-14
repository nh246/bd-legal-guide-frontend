import { useState, useEffect } from 'react';

const DAILY_LIMIT = 5;
const STORAGE_KEY = 'bdlegal_query_count';
const DATE_KEY = 'bdlegal_query_date';

export const useQueryLimit = (plan = 'free') => {
  const [queriesUsed, setQueriesUsed] = useState(0);
  const [canQuery, setCanQuery] = useState(true);

  useEffect(() => {
    if (plan === 'pro') {
      setCanQuery(true);
      setQueriesUsed(0);
      return;
    }

    const today = new Date().toDateString();
    const storedDate = localStorage.getItem(DATE_KEY);
    const storedCount = parseInt(localStorage.getItem(STORAGE_KEY) || '0', 10);

    if (storedDate !== today) {
      localStorage.setItem(DATE_KEY, today);
      localStorage.setItem(STORAGE_KEY, '0');
      setQueriesUsed(0);
      setCanQuery(true);
    } else {
      setQueriesUsed(storedCount);
      setCanQuery(storedCount < DAILY_LIMIT);
    }
  }, [plan]);

  const incrementQuery = () => {
    if (plan === 'pro') return true;

    const today = new Date().toDateString();
    const storedDate = localStorage.getItem(DATE_KEY);

    if (storedDate !== today) {
      localStorage.setItem(DATE_KEY, today);
      localStorage.setItem(STORAGE_KEY, '1');
      setQueriesUsed(1);
      setCanQuery(true);
      return true;
    }

    const current = parseInt(localStorage.getItem(STORAGE_KEY) || '0', 10);
    if (current >= DAILY_LIMIT) {
      setCanQuery(false);
      return false;
    }

    const updated = current + 1;
    localStorage.setItem(STORAGE_KEY, String(updated));
    setQueriesUsed(updated);
    setCanQuery(updated < DAILY_LIMIT);
    return true;
  };

  const remaining = plan === 'pro' ? Infinity : Math.max(0, DAILY_LIMIT - queriesUsed);

  return { queriesUsed, remaining, canQuery, incrementQuery, dailyLimit: DAILY_LIMIT };
};
