import { getSocket } from '@/config/socket';
import { useGameState } from '@/hooks/useGameState';
import type { Player } from '@shared/types/globals';
import { useEffect, useState } from 'react';

interface Props {
  handleStart: () => void;
}

export default function WaitingRoom({ handleStart }: Props) {
  const { gState, lState } = useGameState();
  const [ready, setReady] = useState(false);
  const [players, setPlayers] = useState(gState.players);

  const isManager = gState.players.length > 0 && gState.players[0]?.name === lState.nickname;

  useEffect(() => {
    setPlayers(gState.players);
  }, [gState.players]);

  useEffect(() => {
    const socket = getSocket();

    const handleReadyChanged = (players: Player[]) => {
      setPlayers(players);
    };

    socket.on('readyChanged', handleReadyChanged);

    return () => {
      socket.off('readyChanged', handleReadyChanged);
    };
  }, [gState]);

  const handleToggleReady = () => {
    const socket = getSocket();
    socket.emit('set_ready', !ready);
    setReady((r) => !r);
  };

  const allReady = players.length === 4 && players.every((p) => p.isReady);

  return (
    <div className="p-8 flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Poczekalnia</h1>
      <div className="mb-4">Gracze w poczekalni:</div>

      <ul className="mb-4">
        {players.map((p, i) => (
          <li key={p.id} className={i === 0 ? 'font-bold text-blue-700' : ''}>
            {p.name} {i === 0 && '(zarządca)'}
            <span className={p.isReady ? 'text-green-600 ml-2' : 'text-gray-400 ml-2'}>
              {p.isReady ? '✔️ gotowy' : 'niegotowy'}
            </span>
          </li>
        ))}
      </ul>

      <button
        className={`mb-4 px-4 py-2 rounded font-bold ${ready ? 'bg-yellow-500 text-white' : 'bg-gray-300 text-black'}`}
        onClick={handleToggleReady}
      >
        {ready ? 'Cofnij gotowość' : 'Jestem gotowy'}
      </button>

      {isManager && allReady && (
        <button
          className="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded"
          onClick={handleStart}
        >
          Start gry
        </button>
      )}

      {!isManager && <div className="text-gray-500">Czekaj na zarządcę...</div>}

      {isManager && players.length < 4 && <div className="text-gray-500">Czekaj na 4 graczy...</div>}

      {isManager && players.length === 4 && !allReady && (
        <div className="text-gray-500">Czekaj aż wszyscy będą gotowi...</div>
      )}
    </div>
  );
}
