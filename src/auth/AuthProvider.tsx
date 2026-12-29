import { useEffect, useMemo, useState, type ReactNode } from "react";
import { AuthContext, type AuthState, type User } from "./AuthContext";
import {
  GOOGLE_CLIENT_ID,
  loadGoogleIdentity,
  type GoogleCredentialResponse,
} from "./googleIdentity";

// Who is signed in, for the whole app.
//
// The session itself is an httpOnly cookie that the backend sets: this code
// can't read it (that's the point: an XSS bug can't steal it). The browser
// sends it with every /api request by itself. So here we only keep the user
// the backend told us about.
function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [checking, setChecking] = useState(true);
  const [googleReady, setGoogleReady] = useState(false);
  const [failed, setFailed] = useState(false);

  // When the app opens: is this browser still signed in (a valid cookie)?
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/auth/me", { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json() as Promise<User | null>;
      })
      .then((me) => {
        setUser(me);
        setChecking(false);
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        console.error("Checking the sign-in failed:", error);
        setChecking(false); // show the sign-in button
      });
    return () => controller.abort();
  }, []);

  // Load Google's script and tell it what to do after a sign-in
  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) {
      console.warn("Sign-in is off: VITE_GOOGLE_CLIENT_ID is not set");
      return;
    }
    const clientId = GOOGLE_CLIENT_ID;
    let cancelled = false;

    // Google calls this with the ID token. We don't trust or decode it here:
    // the backend checks it and answers with the user + a session cookie.
    async function handleCredential({ credential }: GoogleCredentialResponse) {
      setFailed(false);
      try {
        const response = await fetch("/api/auth/google", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ credential }),
        });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        setUser(await response.json());
      } catch (error) {
        console.error("Sign-in failed:", error);
        setFailed(true);
      }
    }

    loadGoogleIdentity()
      .then((google) => {
        if (cancelled) return;
        google.accounts.id.initialize({
          client_id: clientId,
          callback: handleCredential,
          auto_select: false,
        });
        setGoogleReady(true);
      })
      .catch((error) => console.error(error));

    return () => {
      cancelled = true;
    };
  }, []);

  // useMemo: the context value stays the same object until something in it
  // changes, so components using it don't re-render for nothing.
  const value = useMemo<AuthState>(() => {
    async function signOut() {
      try {
        await fetch("/api/auth/logout", { method: "POST" });
      } catch (error) {
        console.error("Sign-out failed:", error);
      }
      setUser(null);
      window.google?.accounts.id.disableAutoSelect();
    }
    return { user, checking, googleReady, failed, signOut };
  }, [user, checking, googleReady, failed]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
