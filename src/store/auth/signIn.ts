import { atom } from 'jotai';

import { userAtom } from './session';
import type { Mode } from '@/types';

interface SignInInput {
  username: string;
  password: string;
  mode: Mode;
}

export const signInAtom = atom(null, async (_get, set, input: SignInInput) => {
  const user = { id: 'dev-user', username: input.username.trim() || 'reader' };
  set(userAtom, user);
  return user;
});
