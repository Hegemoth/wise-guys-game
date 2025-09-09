import { useGameState } from '@/hooks/useGameState';

export default function BoardCorners() {
  const { gState } = useGameState();

  const corners = ['top-left', 'top-right', 'bottom-left', 'bottom-right'];

  const getPositionClasses = (corner: string) => {
    return corner === 'top-left'
      ? 'top-0 left-0'
      : corner === 'top-right'
      ? 'top-0 right-0'
      : corner === 'bottom-left'
      ? 'bottom-0 left-0'
      : 'bottom-0 right-0';
  };

  return corners.map((corner, i) => {
    const player = gState.players[i];

    return (
      <div key={corner} className={`absolute p-2 font-bold ${getPositionClasses(corner)}`}>
        {player ? player.name : '-'}
      </div>
    );
  });
}
