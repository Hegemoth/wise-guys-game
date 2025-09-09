export interface Player {
  id: string;
  name: string;
  isReady: boolean;
  score: number;
}

export interface GlobalState {
  players: Player[];
  allPlayersReady: boolean;
  isGameStarted: boolean;
  isGameEnded: boolean;
  turn: number;
  round: number;
}

export interface LocalState {
  nickname: string;
  hasJoined: boolean;
  isMyTurn: boolean;
}

export type GlobalAction = { type: 'set_global_state'; payload: GlobalState };

export type LocalAction =

  | { type: 'set_nickname'; payload: string }
  | { type: 'set_has_joined'; payload: boolean }
  | { type: 'set_my_turn'; payload: boolean };

export interface ServerToClientEvents {
  state: (globalState: GlobalState) => void;
  yourTurn: () => void;
  readyChanged: (players: Player[]) => void;
}

export interface ClientToServerEvents {
  join: (nickname: string) => void;
  start: () => void;
  action: () => void;
  set_ready: (ready: boolean) => void;
}
