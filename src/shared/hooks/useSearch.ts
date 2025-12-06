import { useState, useCallback } from "react";

interface UseSearchOptions {
  initialValue?: string;
  onSearchChange?: (value: string) => void;
}

/**
 * Hook for managing search state
 * Supports both controlled and uncontrolled modes
 */
export function useSearch(options: UseSearchOptions = {}) {
  const { initialValue = "", onSearchChange } = options;
  const [internalValue, setInternalValue] = useState(initialValue);

  const handleChange = useCallback(
    (value: string) => {
      if (onSearchChange) {
        onSearchChange(value);
      } else {
        setInternalValue(value);
      }
    },
    [onSearchChange]
  );

  const value = onSearchChange ? initialValue : internalValue;

  return {
    value,
    onChange: handleChange,
    setValue: handleChange,
  };
}

