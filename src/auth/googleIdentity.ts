// Google Identity Services (GIS): Google's own script for "Sign in with Google".
// It shows Google's button and pop-up; the user types their password on
// Google's page, never in our app. When they are done, GIS calls our callback
// with an ID token (`credential`), which we send to our backend to check.
//
// Only the few parts of the script we use are typed here.

export type GoogleCredentialResponse = {
  credential: string; // the ID token (a JWT signed by Google)
};

type GoogleButtonOptions = {
  type: "standard" | "icon";
  shape?: "rectangular" | "pill" | "circle" | "square";
  theme?: "outline" | "filled_blue" | "filled_black";
  size?: "large" | "medium" | "small";
  text?: "signin_with" | "signin" | "continue_with";
  width?: number; // in px (a standard button only)
};

type GoogleIdentityServices = {
  accounts: {
    id: {
      initialize(options: {
        client_id: string;
        callback: (response: GoogleCredentialResponse) => void;
        auto_select?: boolean;
      }): void;
      renderButton(parent: HTMLElement, options: GoogleButtonOptions): void;
      // After sign-out: don't sign the user straight back in next time
      disableAutoSelect(): void;
    };
  };
};

declare global {
  interface Window {
    google?: GoogleIdentityServices;
  }
}

// One OAuth client ID per app, from Google Cloud Console (.env.local).
// Not a secret (it is in every token and on the page), but each app has its own.
export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID as
  | string
  | undefined;

const SCRIPT_URL = "https://accounts.google.com/gsi/client";

// Loads Google's script once, however many times it is called.
let loading: Promise<GoogleIdentityServices> | null = null;

export function loadGoogleIdentity(): Promise<GoogleIdentityServices> {
  loading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = SCRIPT_URL;
    script.async = true;
    script.onload = () =>
      window.google
        ? resolve(window.google)
        : reject(new Error("Google sign-in script loaded without `google`"));
    script.onerror = () => {
      loading = null; // let a later call try again
      reject(new Error("Could not load Google sign-in"));
    };
    document.head.append(script);
  });
  return loading;
}
