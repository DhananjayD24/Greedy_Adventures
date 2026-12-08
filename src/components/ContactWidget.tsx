"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import { ChatIcon, CloseIcon, HeadsetIcon } from "./icons";
import { ChatPanel } from "./ChatPanel";

export function ContactWidget() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const chatPanelRef = useRef<HTMLDivElement>(null);
  const chatButtonRef = useRef<HTMLButtonElement>(null);
  const [sent, setSent] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactError, setContactError] = useState("");

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Node | null;
      if (!target) return;

      const contactTarget = target instanceof HTMLElement ? target.closest("[data-contact]") : null;
      if (contactTarget) {
        event.preventDefault();
        setChatOpen(false);
        setSent(false);
        setContactError("");
        const dialog = dialogRef.current;
        if (dialog && !dialog.open) dialog.showModal();
        return;
      }

      if (!chatOpen) return;
      if (chatPanelRef.current?.contains(target)) return;
      if (chatButtonRef.current?.contains(target)) return;
      setChatOpen(false);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setChatOpen(false);
    };

    document.addEventListener("pointerdown", onClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [chatOpen]);

  const close = () => dialogRef.current?.close();
  const openContact = () => {
    setChatOpen(false);
    setSent(false);
    setContactError("");
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  };

  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setContactError("");
    setContactSubmitting(true);

    const formData = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          phone: formData.get("phone"),
        }),
      });
      const result: unknown = await response.json();
      if (!response.ok) {
        const message =
          typeof result === "object" &&
          result !== null &&
          "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "We couldn't save your request. Please try again.";
        throw new Error(message);
      }
      setSent(true);
    } catch (error) {
      setContactError(
        error instanceof Error
          ? error.message
          : "We couldn't save your request. Please try again.",
      );
    } finally {
      setContactSubmitting(false);
    }
  }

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
              Your callback request is with our team. Blue skies!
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
              onSubmit={submitContact}
            >
              <label className="cd-field">
                <span>Your name</span>
                <input name="name" type="text" autoComplete="name" required />
              </label>
              <label className="cd-field">
                <span>Phone number</span>
                <input name="phone" type="tel" autoComplete="tel" required />
              </label>
              {contactError && (
                <p className="chat-form-error" role="alert">
                  {contactError}
                </p>
              )}
              <button
                className="btn btn-dark cd-send"
                type="submit"
                disabled={contactSubmitting}
              >
                {contactSubmitting ? "Sending request…" : "Request a callback"}
              </button>
            </form>
          </>
        )}
      </dialog>

      {chatOpen && (
        <div ref={chatPanelRef} className="chat-panel-anchor">
          <ChatPanel
            onClose={() => setChatOpen(false)}
            onContact={openContact}
          />
        </div>
      )}

      <button
        ref={chatButtonRef}
        type="button"
        className="fab fab-chat"
        aria-haspopup="dialog"
        aria-expanded={chatOpen}
        aria-label={chatOpen ? "Close chat" : "Open chat"}
        onClick={() => setChatOpen((open) => !open)}
      >
        <ChatIcon />
        <span>Chat</span>
      </button>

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
