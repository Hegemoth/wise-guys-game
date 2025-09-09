import { GlobalContext } from '@/contexts/GlobalContext';
import { LocalContext } from '@/contexts/LocalContext';
import { useContext } from 'react';

export function useGameState() {
  const { gState, gDispatch } = useContext(GlobalContext);
  const { lState, lDispatch } = useContext(LocalContext);

  return { gState, gDispatch, lState, lDispatch };
}
