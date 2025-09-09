import type { LocalAction, LocalState } from '@shared/types/globals';

export const localReducer = (state: LocalState, { type, payload }: LocalAction): LocalState => {
  switch (type) {
    case 'set_nickname':
      return { ...state, nickname: payload };

    case 'set_has_joined':
      return { ...state, hasJoined: payload };

    case 'set_my_turn':
      return { ...state, isMyTurn: payload };

    default:
      throw new Error('Unknown action');
  }
};
