import type { LocalAction, LocalState } from '@shared/types/globals';
import { createContext } from 'react';

type LocalContextType = {
  lState: LocalState;
  lDispatch: React.Dispatch<LocalAction>;
};

export const LocalContext = createContext<LocalContextType>({
  lState: {
    nickname: '',
    hasJoined: false,
    isMyTurn: false,
  },
  lDispatch: () => {},
});
