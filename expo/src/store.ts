// A tiny in-memory store so the prototype remembers what you do while it is open.
// Nothing is saved or sent anywhere.
import { useSyncExternalStore } from 'react';

export type Delegate = {
  id: string;
  name: string;
  relation: string;
  agency: string;
  can: string[];
  until: string;
};

export type LogEntry = {
  id: string;
  icon: 'calc' | 'heart' | 'health' | 'bank' | 'building' | 'person';
  title: string;
  what: string;
  meta: string;
  status: 'Active' | 'Shared' | 'Declined' | 'Expired' | 'Ended';
  active: boolean;
};

type State = { delegates: Delegate[]; log: LogEntry[]; claimed: boolean };

let state: State = {
  claimed: false,
  delegates: [],
  log: [
    { id: 'tax', icon: 'calc', title: 'Tax preparer app', what: 'AGI, IP PIN, dependents', meta: 'IRS · ends Apr 15, 2027', status: 'Active', active: true },
    { id: 'medicare', icon: 'heart', title: 'Medicare.gov', what: 'Caregiver link to a parent', meta: 'SSA · renews Nov 18, 2027', status: 'Active', active: true },
    { id: 'health', icon: 'health', title: 'HealthCare.gov', what: 'Household income and size', meta: 'IRS · one-time, Dec 2', status: 'Shared', active: false },
    { id: 'lender', icon: 'bank', title: 'Mortgage lender', what: 'Three years of returns', meta: 'IRS · Nov 24', status: 'Declined', active: false },
    { id: 'state', icon: 'building', title: 'State tax agency', what: 'Verified person, address', meta: 'GSA · ended Oct 9', status: 'Expired', active: false },
  ],
};

const listeners = new Set<() => void>();
function set(next: State) {
  state = next;
  listeners.forEach((l) => l());
}

export function useWallet() {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
    () => state,
  );
}

export function addDelegate(d: Omit<Delegate, 'id'>) {
  const id = `d${Date.now()}`;
  set({
    ...state,
    delegates: [...state.delegates, { ...d, id }],
    log: [
      { id, icon: 'person', title: `${d.name} acts for you`, what: d.can.join(', '), meta: `${d.agency} · ${d.until}`, status: 'Active', active: true },
      ...state.log,
    ],
  });
}

export function endAccess(id: string) {
  set({
    ...state,
    delegates: state.delegates.filter((d) => d.id !== id),
    log: state.log.map((e) => (e.id === id ? { ...e, status: 'Ended', active: false, meta: `${e.meta.split(' · ')[0]} · ended today` } : e)),
  });
}

export function claimAccount() {
  if (state.claimed) return;
  set({
    ...state,
    claimed: true,
    log: [
      { id: 'claim', icon: 'bank', title: 'Trump Accounts', what: 'Identity, authority for Mia, SSN', meta: 'Treasury · one time, today', status: 'Shared', active: false },
      ...state.log,
    ],
  });
}
