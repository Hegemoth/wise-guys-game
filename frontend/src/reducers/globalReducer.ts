import type { GlobalAction, GlobalState } from '@shared/types/globals';

export const globalReducer = (state: GlobalState, { type, payload }: GlobalAction): GlobalState => {
  switch (type) {
    case 'set_global_state':
      return { ...state, ...payload };

    default:
      throw new Error('Unknown action');
  }
};
