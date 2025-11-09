import { useState, useEffect, useCallback } from 'react';
import StorageManager from '../utils/storage.js';

/**
 * Hook for managing localStorage operations
 */
export function useStorage(key, defaultValue = null) {
  const storage = new StorageManager();
  const [value, setValue] = useState(() => storage.get(key, defaultValue));
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      const storedValue = storage.get(key, defaultValue);
      setValue(storedValue);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }, [key, defaultValue]);

  const setStoredValue = useCallback((newValue) => {
    try {
      storage.set(key, newValue);
      setValue(newValue);
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }, [key, storage]);

  const removeStoredValue = useCallback(() => {
    try {
      storage.remove(key);
      setValue(defaultValue);
      setError(null);
    } catch (err) {
      setError(err.message);
    }
  }, [key, defaultValue, storage]);

  return {
    value,
    setValue: setStoredValue,
    remove: removeStoredValue,
    isLoading,
    error
  };
}

/**
 * Hook for managing GitHub API key
 */
export function useApiKey() {
  const { value: apiKey, setValue, isLoading, error } = useStorage('api_key', '');
  const [isValidating, setIsValidating] = useState(false);

  const validateKey = useCallback(async (token) => {
    if (!token) return false;
    
    setIsValidating(true);
    try {
      const response = await fetch('https://api.github.com/user', {
        headers: {
          'Authorization': `token ${token}`,
          'User-Agent': 'GitHub-Stars-Wiki-Local'
        }
      });
      return response.ok;
    } catch (error) {
      return false;
    } finally {
      setIsValidating(false);
    }
  }, []);

  const setApiKey = useCallback(async (token) => {
    setValue(token);
    if (token) {
      const isValid = await validateKey(token);
      if (!isValid) {
        throw new Error('Invalid GitHub API token');
      }
    }
  }, [setValue, validateKey]);

  return {
    apiKey,
    setApiKey,
    isValidating,
    isLoading,
    error
  };
}