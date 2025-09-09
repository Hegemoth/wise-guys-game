import { getSocket } from '@/config/socket';
import type { GameState, SocketType } from '@/types/locals';
import type { GlobalState } from '@shared/types/globals';
import { useEffect, useRef, useState } from 'react';

type UseSocketGameProps = GameState & {
  // Future props(?)
};

export function useSocketGame({ gState, lState, gDispatch, lDispatch }: UseSocketGameProps) {
  const [socketError, setSocketError] = useState<string | null>(null);
  const socketRef = useRef<SocketType | null>(null);

  useEffect(() => {
    if (!lState.hasJoined) return;

    const socket = getSocket();
    socketRef.current = socket;

    const handleState = (game: GlobalState) => {
      gDispatch({ type: 'set_global_state', payload: game });
    };

    const handleYourTurn = () => {
      lDispatch({ type: 'set_my_turn', payload: true });
    };

    const handleDisconnect = () => {
      setSocketError('Server disconnected.');
      lDispatch({ type: 'set_my_turn', payload: false });
    };

    socket.on('state', handleState);
    socket.on('yourTurn', handleYourTurn);
    socket.on('disconnect', handleDisconnect);
    socket.emit('join', lState.nickname);

    return () => {
      socket.off('state', handleState);
      socket.off('yourTurn', handleYourTurn);
      socket.off('disconnect', handleDisconnect);
      lDispatch({ type: 'set_my_turn', payload: false });
    };
  }, [lState.hasJoined, lState.nickname, gDispatch, lDispatch]);

  useEffect(() => {
    const socket = socketRef.current;

    if (!socket) return;

    if (gState.players[gState.turn]?.id !== socket.id) {
      lDispatch({ type: 'set_my_turn', payload: false });
    }
  }, [gState, lDispatch]);

  const handleJoin = () => {
    if (lState.nickname.trim() !== '') {
      lDispatch({ type: 'set_has_joined', payload: true });
      setSocketError(null);
    }
  };

  const handleStart = () => {
    socketRef.current?.emit('start');
  };

  const handleAction = () => {
    socketRef.current?.emit('action');
  };

  return { socketError, handleJoin, handleStart, handleAction };
}
