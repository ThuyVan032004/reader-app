import { atom } from 'jotai';

export interface SessionUser {
  id: string;
  username: string;
}

export const userAtom = atom<SessionUser | null>(null);

export const bootstrapSessionAtom = atom(null, async (_get, set) => {
  set(userAtom, null);
  return null;
});

export const signOutAtom = atom(null, async (_get, set) => {
  set(userAtom, null);
});
