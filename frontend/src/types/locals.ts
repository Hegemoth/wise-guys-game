import type { getSocket } from '@/config/socket';
import type { useGameState } from '@/hooks/useGameState';

export type GameState = ReturnType<typeof useGameState>;

export type SocketType = ReturnType<typeof getSocket>;
