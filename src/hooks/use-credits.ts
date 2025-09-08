import { useState, useEffect } from 'react';

export interface UserCredits {
  userId: string;
  credits: number;
  lastUpdated: string;
}

export function useCredits(userId?: string) {
  const [credits, setCredits] = useState<number>(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchCredits = async () => {
    if (!userId) return;
    
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/users/${userId}/credits`);
      if (!response.ok) {
        throw new Error('Failed to fetch credits');
      }
      
      const data = await response.json();
      setCredits(data.credits);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch credits';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const addCredits = async (amount: number) => {
    if (!userId) return false;

    try {
      const response = await fetch(`/api/users/${userId}/credits`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ credits: amount }),
      });

      if (!response.ok) {
        throw new Error('Failed to add credits');
      }

      const data = await response.json();
      setCredits(data.credits);
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to add credits';
      setError(errorMessage);
      return false;
    }
  };

  const useCredit = async () => {
    if (!userId || credits <= 0) return false;

    try {
      const response = await fetch(`/api/users/${userId}/credits`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ credits: credits - 1 }),
      });

      if (!response.ok) {
        throw new Error('Failed to use credit');
      }

      const data = await response.json();
      setCredits(data.credits);
      return true;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to use credit';
      setError(errorMessage);
      return false;
    }
  };

  useEffect(() => {
    fetchCredits();
  }, [userId]);

  return {
    credits,
    isLoading,
    error,
    addCredits,
    useCredit,
    refetch: fetchCredits,
  };
}
