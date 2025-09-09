import BoardCorners from '@/components/BoardCorners';
import EnterNickname from '@/components/EnterNickname';
import WaitingRoom from '@/components/WaitingRoom';
import { useGameState } from '@/hooks/useGameState';
import { useSocketGame } from '@/hooks/useSocket';

export default function Game() {
  const gameState = useGameState();
  const { socketError, handleJoin, handleStart, handleAction } = useSocketGame(gameState);

  const { gState, lState } = gameState;

  if (!lState.hasJoined) {
    return <EnterNickname handleJoin={handleJoin} error={socketError} />;
  }

  if (!gState.isGameStarted) {
    return <WaitingRoom handleStart={handleStart} />;
  }

  return (
    <div className="relative p-8 h-[400px] border-2 border-black">
      <h1 className="text-xl font-bold mb-2">Grube Ryby - MVP</h1>
      <p className="mb-4">Kolejka gracza: {gState.players[gState.turn]?.name || '-'}</p>

      {socketError && <div className="mb-2 text-red-600 font-bold">{socketError}</div>}

      {lState.isMyTurn && <div className="mb-2 text-green-700 font-bold">To Twoja tura!</div>}

      <button
        onClick={handleAction}
        disabled={!lState.isMyTurn}
        className={`font-bold py-2 px-4 rounded mb-2 text-white transition-colors ${
          lState.isMyTurn ? 'bg-green-500 hover:bg-green-600 cursor-pointer' : 'bg-gray-400 cursor-not-allowed'
        }`}
      >
        Zagraj turę
      </button>
      <BoardCorners />
    </div>
  );
}
