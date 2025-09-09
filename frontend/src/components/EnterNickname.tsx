import { useGameState } from '@/hooks/useGameState';


interface Props {
  handleJoin: () => void;
  error?: string | null;
}

export default function EnterNickname({ handleJoin, error }: Props) {
  const { lState, lDispatch } = useGameState();

  return (
    <div className="p-8 flex flex-col items-center justify-center min-h-screen">
      <h1 className="text-2xl font-bold mb-4">Grube Ryby - wpisz nick</h1>
      {typeof error === 'string' && error && (
        <div className="mb-2 text-red-600 font-bold">{error}</div>
      )}
      <input
        type="text"
        value={lState.nickname}
        onChange={(e) => lDispatch({ type: 'set_nickname', payload: e.target.value })}
        placeholder="Twój nick"
        className="border rounded p-2 mb-4 w-64 text-center"
      />
      <button
        onClick={handleJoin}
        className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
      >
        Dołącz
      </button>
    </div>
  );
}
