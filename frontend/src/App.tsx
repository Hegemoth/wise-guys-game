import gangsData from '@shared/data/gangs.json';
import type { Gangs } from '@shared/types/gang';
import { useReducer } from 'react';
import Game from './components/Game';
import { GlobalContext } from './contexts/GlobalContext';
import { LocalContext } from './contexts/LocalContext';
import { globalReducer } from './reducers/globalReducer';
import { localReducer } from './reducers/localReducer';

const gangs: Gangs = gangsData;

export default function App() {
  const [gState, gDispatch] = useReducer(globalReducer, {
    players: [],
    turn: 0,
    allPlayersReady: false,
    isGameStarted: false,
    isGameEnded: false,
    round: 1,
  });

  const [lState, lDispatch] = useReducer(localReducer, {
    nickname: '',
    hasJoined: false,
    isMyTurn: false,
  });

  return (
    <GlobalContext.Provider value={{ gState, gDispatch }}>
      <LocalContext.Provider value={{ lState, lDispatch }}>
        <Game />
        {Object.values(gangs).map((gang) => (
          <div key={gang.name} className="p-4 border rounded mb-2">
            <h2 className="font-bold">{gang.name}</h2>
            <p>Clout: {gang.clout}</p>
            <p>
              Assets: 💵 {gang.assets.cash}, 🔫 {gang.assets.guns}, 🍾 {gang.assets.booze}
            </p>
          </div>
        ))}
      </LocalContext.Provider>
    </GlobalContext.Provider>
  );
}
