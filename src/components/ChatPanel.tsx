"use client";

import { useEffect, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport, type UIMessage } from "ai";
import {
  type BookingDraft,
  adventureSearchResultSchema,
  bookingDraftSchema,
  mediaSearchResultSchema,
  officialInformationResultSchema,
} from "@/lib/chat-contracts";
import {
  AdventureCards,
  BookingCard,
  MediaCards,
  SourceLinks,
} from "@/components/ChatCards";
import { CloseIcon } from "@/components/icons";

function getToolOutput(
  part: UIMessage["parts"][number],
  name: string,
): unknown {
  if (part.type !== `tool-${name}`) return undefined;
  if ("state" in part && part.state === "output-available" && "output" in part) {
    return part.output;
  }
  return undefined;
}

export function ChatPanel({
  onClose,
  onContact,
}: {
  onClose: () => void;
  onContact: () => void;
}) {
  const { messages, sendMessage, status, error, clearError } = useChat({
    transport: new DefaultChatTransport({ api: "/api/chat" }),
  });
  const [input, setInput] = useState("");
  const [selectedBooking, setSelectedBooking] = useState<BookingDraft | null>(
    null,
  );
  const bodyRef = useRef<HTMLDivElement>(null);
  const isBusy = status === "submitted" || status === "streaming";

  useEffect(() => {
    bodyRef.current?.scrollTo({
      top: bodyRef.current.scrollHeight,
      behavior: "auto",
    });
  }, [messages, selectedBooking, status]);

  function send(text: string) {
    const trimmed = text.trim();
    if (!trimmed || isBusy) return;
    clearError();
    setSelectedBooking(null);
    sendMessage({ text: trimmed });
    setInput("");
  }

  return (
    <div
      className="chat-panel"
      role="dialog"
      aria-label="Plan your adventure"
      aria-modal="false"
    >
      <div className="chat-panel-head">
        <div>
          <p className="chat-panel-title">Plan your adventure</p>
          <p className="chat-panel-sub">
            Real details from Greedy Adventures, tailored to you.
          </p>
        </div>
        <button
          type="button"
          className="cd-close"
          aria-label="Close chat"
          onClick={onClose}
        >
          <CloseIcon />
        </button>
      </div>
      <div ref={bodyRef} className="chat-panel-body" aria-live="polite">
        {messages.length === 0 && (
          <div className="chat-welcome">
            <p className="chat-bubble">
              Hey! Where are you dreaming of jumping? I can find a few matching
              experiences and show you what the trip looks like.
            </p>
            <div className="chat-suggestions">
              <button
                type="button"
                onClick={() =>
                  send("I'm thinking about a Pattaya trip. What could I do there?")
                }
              >
                Explore Pattaya
              </button>
              <button
                type="button"
                onClick={() => send("Show me skydiving packages and photos.")}
              >
                Find a jump
              </button>
            </div>
          </div>
        )}
        {messages.map((message) => (
          <div
            className={`chat-message chat-message-${message.role}`}
            key={message.id}
          >
            {message.parts.map((part, index) => {
              if (part.type === "text") {
                return (
                  <p className="chat-bubble" key={`${message.id}-text-${index}`}>
                    {part.text}
                  </p>
                );
              }

              const adventureOutput = getToolOutput(part, "find_adventures");
              if (adventureOutput !== undefined) {
                const result =
                  adventureSearchResultSchema.safeParse(adventureOutput);
                return result.success ? (
                  <AdventureCards
                    key={`${message.id}-adventures-${index}`}
                    result={result.data}
                    onBookOption={setSelectedBooking}
                  />
                ) : null;
              }

              const mediaOutput = getToolOutput(part, "find_media");
              if (mediaOutput !== undefined) {
                const result = mediaSearchResultSchema.safeParse(mediaOutput);
                return result.success ? (
                  <MediaCards
                    key={`${message.id}-media-${index}`}
                    result={result.data}
                  />
                ) : null;
              }

              const informationOutput = getToolOutput(
                part,
                "search_official_information",
              );
              if (informationOutput !== undefined) {
                const result =
                  officialInformationResultSchema.safeParse(informationOutput);
                return result.success ? (
                  <SourceLinks
                    key={`${message.id}-sources-${index}`}
                    result={result.data}
                  />
                ) : null;
              }

              const bookingOutput = getToolOutput(part, "prepare_booking");
              if (bookingOutput !== undefined) {
                const result = bookingDraftSchema.safeParse(bookingOutput);
                return result.success ? (
                  <BookingCard
                    key={`${message.id}-booking-${index}`}
                    draft={result.data}
                  />
                ) : null;
              }

              return null;
            })}
          </div>
        ))}
        {selectedBooking && (
          <div className="chat-message chat-message-assistant">
            <BookingCard draft={selectedBooking} />
          </div>
        )}
        {isBusy && (
          <p className="chat-thinking" role="status">
            Finding the right details…
          </p>
        )}
        {error && (
          <div className="chat-error" role="alert">
            <p>
              I couldn&apos;t reach the assistant just now. You can try again or
              talk to our team.
            </p>
            <button type="button" onClick={onContact}>
              Talk to a human
            </button>
          </div>
        )}
        {messages.some(
          (message) =>
            message.role === "assistant" &&
            message.parts.some((part) => part.type === "text"),
        ) && (
          <button
            className="chat-human-link"
            type="button"
            onClick={onContact}
          >
            Prefer a person? Request a callback
          </button>
        )}
      </div>
      <form
        className="chat-panel-form"
        onSubmit={(event) => {
          event.preventDefault();
          send(input);
        }}
      >
        <input
          className="chat-input"
          type="text"
          name="message"
          placeholder="Ask about your adventure..."
          value={input}
          onChange={(event) => setInput(event.target.value)}
          aria-label="Message"
          maxLength={3000}
          disabled={isBusy}
        />
        <button
          className="chat-send"
          type="submit"
          disabled={!input.trim() || isBusy}
        >
          Send
        </button>
      </form>
    </div>
  );
}
