import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useAuth } from "../auth/AuthContext";
import Icon from "../icons/Icon";
import Dialog from "./Dialog";
import AboutApp from "./AboutApp";
import "./AccountButton.css";

const ACCOUNT_MENU_ID = "account-menu";

// Top right of the map: one round button that always opens a small menu.
//   Signed out: a person icon; the menu has Google's "Sign in with Google"
//               button and "About this app".
//   Signed in:  the user's photo; the menu has their name, "About this app"
//               and "Sign out".
// "About this app" opens a dialog (AboutApp) that this component owns.
function AccountButton() {
  const { user, checking, googleReady, failed, signOut } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const googleButtonRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Signed out, menu open: let Google draw its own button in our empty div.
  // Google's rules say to use their button (logo, colours), not a home-made one.
  const showGoogleButton = isMenuOpen && !user && googleReady;
  useEffect(() => {
    const parent = googleButtonRef.current;
    if (!showGoogleButton || !parent) return;
    window.google?.accounts.id.renderButton(parent, {
      type: "standard",
      theme: "outline",
      size: "large",
      shape: "pill",
      text: "signin_with",
      width: 220,
    });
  }, [showGoogleButton]);

  // A click outside closes the menu
  useEffect(() => {
    if (!isMenuOpen) return;
    function handlePointerDown(event: PointerEvent) {
      if (!wrapperRef.current?.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [isMenuOpen]);

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape" && isMenuOpen) {
      setIsMenuOpen(false);
      buttonRef.current?.focus();
    }
  }

  function openAbout() {
    setIsMenuOpen(false);
    setIsAboutOpen(true);
  }

  // The dialog's menu item is gone by now: give focus back to the button
  function closeAbout() {
    setIsAboutOpen(false);
    buttonRef.current?.focus();
  }

  async function handleSignOut() {
    setIsMenuOpen(false);
    await signOut();
  }

  // Still asking the backend: keep the space, so nothing jumps
  if (checking) {
    return <div className="account account--placeholder" aria-hidden="true" />;
  }

  const displayName = user ? (user.name ?? user.email) : null;

  return (
    <div ref={wrapperRef} className="account" onKeyDown={handleKeyDown}>
      <button
        ref={buttonRef}
        type="button"
        className={`account__button${user ? "" : " account__button--signed-out"}`}
        aria-label={displayName ? `Account: ${displayName}` : "Account and app information"}
        aria-expanded={isMenuOpen}
        aria-controls={ACCOUNT_MENU_ID}
        onClick={() => setIsMenuOpen((open) => !open)}
      >
        {!user ? (
          <Icon name="account" size={22} />
        ) : user.picture_url ? (
          // no-referrer: Google's photo server sometimes refuses requests
          // that say which site they come from
          <img
            className="account__photo"
            src={user.picture_url}
            alt=""
            referrerPolicy="no-referrer"
          />
        ) : (
          <span className="account__initial" aria-hidden="true">
            {displayName!.charAt(0).toUpperCase()}
          </span>
        )}
      </button>

      {isMenuOpen && (
        <div id={ACCOUNT_MENU_ID} className="account__menu">
          {user ? (
            <>
              <p className="account__name">{displayName}</p>
              {user.name && <p className="account__email">{user.email}</p>}
            </>
          ) : (
            <div className="account__sign-in">
              <p className="account__hint">Sign in to keep your recent searches.</p>
              {googleReady ? (
                <div ref={googleButtonRef} className="account__google" />
              ) : (
                <p className="account__hint">Sign-in isn't available right now.</p>
              )}
              {failed && (
                <p className="account__failed" role="alert">
                  Sign-in didn't work. Please try again.
                </p>
              )}
            </div>
          )}

          <button type="button" className="account__item" onClick={openAbout}>
            <Icon name="info" size={18} />
            About this app
          </button>
          {user && (
            <button
              type="button"
              className="account__item account__item--sign-out"
              onClick={handleSignOut}
            >
              Sign out
            </button>
          )}
        </div>
      )}

      {isAboutOpen && (
        <Dialog title="About this app" onClose={closeAbout}>
          <AboutApp />
        </Dialog>
      )}
    </div>
  );
}

export default AccountButton;
