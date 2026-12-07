"use client";

import { useEffect, useRef, useState } from "react";
import { ChatIcon, CloseIcon, HeadsetIcon } from "./icons";

export function ContactWidget() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const chatPanelRef = useRef<HTMLDivElement>(null);
  const chatButtonRef = useRef<HTMLButtonElement>(null);
  const [sent, setSent] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState("");

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target as Node | null;
      if (!target) return;

      const contactTarget = target instanceof HTMLElement ? target.closest("[data-contact]") : null;
      if (contactTarget) {
        event.preventDefault();
        setChatOpen(false);
        setSent(false);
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

      {chatOpen && (
        <div
          ref={chatPanelRef}
          className="chat-panel"
          role="dialog"
          aria-label="Chat with us"
          aria-modal="false"
        >
          <div className="chat-panel-head">
            <div>
              <p className="chat-panel-title">Chat with us</p>
              <p className="chat-panel-sub">We usually reply in a few minutes.</p>
            </div>
            <button
              type="button"
              className="cd-close"
              aria-label="Close chat"
              onClick={() => setChatOpen(false)}
            >
              <CloseIcon />
            </button>
          </div>
          <div className="chat-panel-body">
            <p className="chat-bubble">Hi! How can we help with your jump?</p>
          </div>
          <form
            className="chat-panel-form"
            onSubmit={(event) => {
              event.preventDefault();
              setChatMessage("");
            }}
          >
            <input
              className="chat-input"
              type="text"
              name="message"
              placeholder="Type a message..."
              value={chatMessage}
              onChange={(event) => setChatMessage(event.target.value)}
              aria-label="Message"
            />
            <button className="chat-send" type="submit">
              Send
            </button>
          </form>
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
