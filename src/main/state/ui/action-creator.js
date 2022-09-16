import * as actions from '../auth/types';

export function startLoading() {
  return { type: actions.START_LOADING, payload: null };
}

export function stopLoading() {
  return { type: actions.STOP_LOADING, payload: null };
}

export function silentLoading() {
  return { type: actions.START_SILENT_LOADING, payload: null };
}
