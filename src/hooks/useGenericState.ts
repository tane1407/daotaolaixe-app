import {useState, useCallback} from 'react';

export function useGenericState<T>(initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);

  const handleChangeValue = useCallback((newValue: T) => {
    setValue(newValue);
  }, []);

  const reset = useCallback(() => {
    setValue(initialValue);
  }, [initialValue]);

  return {
    value,
    handleChangeValue,
    reset,
  };
}
