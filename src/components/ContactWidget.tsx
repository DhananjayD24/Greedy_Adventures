"use client";

import { useEffect, useRef, useState } from "react";
import { CloseIcon, HeadsetIcon } from "./icons";

export function ContactWidget() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target?.closest("[data-contact]")) return;
      event.preventDefault();
      setSent(false);
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) dialog.showModal();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <>
      <dialog
        ref={dialogRef}
        className="contact-dlg inq-dlg"
        aria-labelledby="contactTitle"
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
      >
        <button
          type="button"
          className="cd-close"
          aria-label="Close"
          onClick={close}
        >
          <CloseIcon />
        </button>
        {sent ? (
          <>
            <h2 id="contactTitle">Thanks!</h2>
            <p className="cd-sub">
              We&apos;ll call you back shortly. Blue skies!
            </p>
            <button
              className="btn btn-dark cd-send"
              type="button"
              onClick={close}
            >
              Done
            </button>
          </>
        ) : (
          <>
            <h2 id="contactTitle">Request a call back</h2>
            <p className="cd-sub">
              Leave your number and we&apos;ll call you back to answer your
              questions.
            </p>
            <form
              className="cd-form"
              onSubmit={(event) => {
                event.preventDefault();
                setSent(true);
              }}
            >
              <label className="cd-field">
                <span>Your name</span>
                <input name="name" type="text" autoComplete="name" required />
              </label>
              <label className="cd-field">
                <span>Phone number</span>
                <input name="phone" type="tel" autoComplete="tel" required />
              </label>
              <button className="btn btn-dark cd-send" type="submit">
                Request a callback
              </button>
            </form>
          </>
        )}
      </dialog>
      <button
        type="button"
        className="fab"
        data-contact="true"
        aria-haspopup="dialog"
      >
        <HeadsetIcon />
        <span>Contact us</span>
      </button>
    </>
  );
}
