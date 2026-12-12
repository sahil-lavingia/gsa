// A tiny in-memory store so the prototype remembers what you do while it is open.
// Nothing is saved or sent anywhere.
import { useSyncExternalStore } from 'react';

import { PERSONAS, type CardId, type LogEntry, type PersonaId } from './data';

export type Delegate = {
  id: string;
  name: string;
  relation: string;
  agency: string;
  can: string[];
  until: string;
};

export type Toast = { id: number; text: string; action?: { label: string; run: () => void } };

type State = {
  personaId: PersonaId;
  /** The tucked cards, back to front. It starts as the person's own order and changes when a card is moved. */
  order: CardId[];
  delegates: Delegate[];
  log: LogEntry[];
  /** Jordan: Mia's Trump Account has been claimed. */
  claimed: boolean;
  /** Casey: the airline's request for a Known Traveler Number has been answered. */
  ktnShared: boolean;
  sound: boolean;
  haptics: boolean;
  /** Goes up by one to replay the wallet's opening. */
  opening: number;
  toast: Toast | null;
};

function fresh(personaId: PersonaId, keep?: State): State {
  return {
    personaId,
    order: PERSONAS[personaId].cards,
    delegates: [],
    log: PERSONAS[personaId].log,
    claimed: false,
    ktnShared: false,
    sound: keep?.sound ?? true,
    haptics: keep?.haptics ?? true,
    opening: (keep?.opening ?? 0) + (keep ? 1 : 0),
    toast: null,
  };
}

let state: State = fresh('jordan');

const listeners = new Set<() => void>();
function set(next: State) {
  state = next;
  listeners.forEach((l) => l());
}
function subscribe(l: () => void) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}
const get = () => state;

export function useWallet() {
  return useSyncExternalStore(subscribe, get, get);
}

export function usePersona() {
  return PERSONAS[useWallet().personaId];
}

/** Switches to another sample person. Their wallet starts fresh. */
export function setPersona(id: PersonaId) {
  if (id !== state.personaId) set(fresh(id, state));
}

/** Remembers where the tucked cards sit after one has been moved. */
export function setOrder(order: CardId[]) {
  if (order.join() !== state.order.join()) set({ ...state, order });
}

export function replayOpening() {
  set({ ...state, opening: state.opening + 1 });
}

export function setSound(sound: boolean) {
  set({ ...state, sound });
}

export function setHaptics(haptics: boolean) {
  set({ ...state, haptics });
}

export function addDelegate(d: Omit<Delegate, 'id'>) {
  const id = `d${Date.now()}`;
  set({
    ...state,
    delegates: [...state.delegates, { ...d, id }],
    log: [{ id, icon: 'person', title: `${d.name} acts for you`, what: d.can.join(', '), meta: `${d.agency} · ${d.until}`, status: 'Active', active: true }, ...state.log],
  });
  return id;
}

/** Ends a delegate's access and offers a way back, so a slip of the thumb is not final. */
export function endAccess(id: string) {
  const before = { delegates: state.delegates, log: state.log };
  const who = state.delegates.find((d) => d.id === id);
  if (!who) return;
  set({
    ...state,
    delegates: state.delegates.filter((d) => d.id !== id),
    log: state.log.map((e) => (e.id === id ? { ...e, status: 'Ended', active: false, meta: `${e.meta.split(' · ')[0]} · ended today` } : e)),
    toast: {
      id: Date.now(),
      text: `Access ended for ${who.name.split(' ')[0]}`,
      action: { label: 'Undo', run: () => set({ ...state, ...before, toast: null }) },
    },
  });
}

export function showToast(text: string) {
  set({ ...state, toast: { id: Date.now(), text } });
}

export function clearToast(id?: number) {
  if (state.toast && (id === undefined || state.toast.id === id)) set({ ...state, toast: null });
}

export function claimAccount() {
  if (state.claimed) return;
  set({
    ...state,
    claimed: true,
    log: [{ id: 'claim', icon: 'bank', title: 'Trump Accounts', what: 'Identity, authority for Mia, SSN', meta: 'Treasury · one time, today', status: 'Shared', active: false }, ...state.log],
  });
}

export function shareKtn() {
  if (state.ktnShared) return;
  set({
    ...state,
    ktnShared: true,
    log: [{ id: 'ktn', icon: 'plane', title: 'Airline app', what: 'Known Traveler Number, name, birth date', meta: 'DoD · this booking, today', status: 'Shared', active: false }, ...state.log],
  });
}

/** Read outside React, for the sound and haptics helpers. */
export const settings = () => ({ sound: state.sound, haptics: state.haptics });
