import { useHistory as useHistoryContext } from '../context/HistoryContext';
import { useCallback } from 'react';

export const useHistory = () => {
  const { state, dispatch } = useHistoryContext();

  const addToHistory = useCallback(
    (item: any) => {
      dispatch({ type: 'ADD_HISTORY', payload: item });
    },
    [dispatch],
  );

  const removeFromHistory = useCallback(
    (id: string) => {
      dispatch({ type: 'REMOVE_HISTORY', payload: id });
    },
    [dispatch],
  );

  const clearHistory = useCallback(() => {
    dispatch({ type: 'CLEAR_HISTORY' });
  }, [dispatch]);

  return {
    history: state.items,
    addToHistory,
    removeFromHistory,
    clearHistory,
  };
};
