import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { HistoryItem } from '../types/recipe';

const HISTORY_KEY = 'MAYS_KITCHEN_HISTORY_V1';

type HistoryState = {
  items: HistoryItem[];
};

type HistoryAction =
  | { type: 'ADD_HISTORY'; payload: HistoryItem }
  | { type: 'REMOVE_HISTORY'; payload: string }
  | { type: 'CLEAR_HISTORY' }
  | { type: 'LOAD_HISTORY'; payload: HistoryItem[] };

const HistoryContext = createContext<
  | {
      state: HistoryState;
      dispatch: React.Dispatch<HistoryAction>;
    }
  | undefined
>(undefined);

function historyReducer(state: HistoryState, action: HistoryAction): HistoryState {
  switch (action.type) {
    case 'ADD_HISTORY': {
      const newItems = [action.payload, ...state.items].slice(0, 50); // Limit to 50 items
      return { ...state, items: newItems };
    }
    case 'REMOVE_HISTORY':
      return { ...state, items: state.items.filter((item) => item.id !== action.payload) };
    case 'CLEAR_HISTORY':
      return { ...state, items: [] };
    case 'LOAD_HISTORY':
      return { ...state, items: action.payload };
    default:
      return state;
  }
}

export const HistoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(historyReducer, { items: [] });

  // Initial load
  useEffect(() => {
    const saved = localStorage.getItem(HISTORY_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Convert string timestamps back to Date objects
        const loaded = parsed.map((item: any) => ({
          ...item,
          timestamp: new Date(item.timestamp),
        }));
        dispatch({ type: 'LOAD_HISTORY', payload: loaded });
      } catch (e) {
        console.error('Failed to load history', e);
      }
    }
  }, []);

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(state.items));
  }, [state.items]);

  return <HistoryContext.Provider value={{ state, dispatch }}>{children}</HistoryContext.Provider>;
};

export const useHistory = () => {
  const context = useContext(HistoryContext);
  if (!context) throw new Error('useHistory must be used within a HistoryProvider');
  return context;
};
