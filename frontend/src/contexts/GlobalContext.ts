import type { GlobalAction, GlobalState } from '@shared/types/globals';
import { createContext } from 'react';

interface GlobalContextType {
  gState: GlobalState;
  gDispatch: React.Dispatch<GlobalAction>;
}

export const GlobalContext = createContext<GlobalContextType>({
  gState: {
    players: [],
    allPlayersReady: false,
    isGameStarted: false,
    isGameEnded: false,
    turn: 0,
    round: 1,
  },
  gDispatch: () => {},
});
