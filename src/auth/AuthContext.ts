import { createContext, useContext } from "react";

// The signed-in user, as GET /api/auth/me returns them
export type User = {
  id: number;
  email: string;
  name: string | null;
  picture_url: string | null;
};

export type AuthState = {
  user: User | null; // null = nobody signed in
  checking: boolean; // true until we know (GET /api/auth/me is on its way)
  googleReady: boolean; // Google's button can be shown
  failed: boolean; // the last sign-in did not work
  signOut: () => Promise<void>;
};

// A context, not props: the account button shows the user now, and later
// features (e.g. saved schools) need them too, deep in the tree.
// Same code as KiwiTrail: both apps use the shared backend's /api/auth.
export const AuthContext = createContext<AuthState | null>(null);

export function useAuth(): AuthState {
  const auth = useContext(AuthContext);
  if (!auth) throw new Error("useAuth() must be inside <AuthProvider>");
  return auth;
}
