"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import Image from "next/image";
import {
  type AdventureSearchResult,
  type BookingDraft,
  type MediaSearchResult,
  type OfficialInformationResult,
  bookingRequestSchema,
} from "@/lib/chat-contracts";

function formatPrice(amount: string | number, currencyCode: string) {
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: currencyCode,
      maximumFractionDigits: 0,
    }).format(Number(amount));
  } catch {
    return `${currencyCode} ${amount}`;
  }
}

function MediaGallery({
  media,
}: {
  media: AdventureSearchResult["destinations"][number]["media"];
}) {
  if (!media.length) return null;

  return (
    <div className="chat-media-grid">
      {media.map((item) => (
        <figure
          className="chat-media-item"
          key={`${item.assetType}-${item.assetUrl}`}
        >
          {item.assetType === "video" ? (
            <video
              controls
              playsInline
              preload="metadata"
              poster={item.posterUrl ?? undefined}
              src={item.assetUrl}
              aria-label={item.title ?? `Video from ${item.scopeLabel}`}
            />
          ) : (
            <Image
              src={item.assetUrl}
              alt={item.altText || item.title || `Skydiving in ${item.scopeLabel}`}
              width={600}
              height={400}
              unoptimized
              loading="lazy"
            />
          )}
          <figcaption>
            {item.title || item.altText || item.scopeLabel}
            {item.assetType === "video" && (
              <span>Video from {item.scopeLabel}</span>
            )}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function AdventureCards({
  result,
  onBookOption,
}: {
  result: AdventureSearchResult;
  onBookOption: (draft: BookingDraft) => void;
}) {
  if (!result.destinations.length) return null;

  return (
    <div className="chat-adventure-list">
      {result.destinations.map((destination) => (
        <section className="chat-destination-card" key={destination.slug}>
          <div className="chat-destination-heading">
            {destination.imageUrl && (
              <Image
                src={destination.imageUrl}
                alt={destination.imageAlt || destination.name}
                width={600}
                height={400}
                unoptimized
                loading="lazy"
              />
            )}
            <div>
              <strong>{destination.name}</strong>
              <span>{destination.countryName}</span>
            </div>
          </div>
          {destination.description && (
            <p className="chat-card-description">{destination.description}</p>
          )}
          {destination.activities.length > 0 && (
            <div className="chat-activity-list">
              <strong>Experiences to explore</strong>
              <ul>
                {destination.activities.map((activity) => (
                  <li key={activity.title}>{activity.title}</li>
                ))}
              </ul>
            </div>
          )}
          {destination.packages.map((packageItem) => (
            <article
              className="chat-package-card"
              key={`${destination.slug}-${packageItem.title}`}
            >
              {packageItem.imageUrl && (
                <Image
                  src={packageItem.imageUrl}
                  alt={packageItem.title}
                  width={600}
                  height={400}
                  unoptimized
                  loading="lazy"
                />
              )}
              <div className="chat-package-content">
                <h4>{packageItem.title}</h4>
                <p>{packageItem.description || packageItem.durationLabel}</p>
                {packageItem.options.map((option) => (
                  <div className="chat-option" key={option.id}>
                    <div className="chat-option-title">
                      <strong>{option.title}</strong>
                      {option.badge && <span>{option.badge}</span>}
                    </div>
                    <p className="chat-option-price">
                      {formatPrice(option.priceAmount, option.currencyCode)}
                      <span>{option.pricingUnit}</span>
                    </p>
                    {option.inclusions.length > 0 && (
                      <ul className="chat-inclusions">
                        {option.inclusions.map((inclusion) => (
                          <li key={inclusion}>{inclusion}</li>
                        ))}
                      </ul>
                    )}
                    <button
                      type="button"
                      className="chat-card-action"
                      onClick={() =>
                        onBookOption({
                          packageOptionId: option.id,
                          packageId: packageItem.id,
                          packageTitle: packageItem.title,
                          optionTitle: option.title,
                          destinationName: destination.name,
                          priceAmount: option.priceAmount,
                          currencyCode: option.currencyCode,
                          pricingUnit: option.pricingUnit,
                          imageUrl: option.imageUrl ?? packageItem.imageUrl,
                          inclusions: option.inclusions,
                        })
                      }
                    >
                      Book this option
                    </button>
                  </div>
                ))}
                {packageItem.href && (
                  <a
                    className="chat-detail-link"
                    href={packageItem.href}
                    target={packageItem.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      packageItem.href.startsWith("http")
                        ? "noreferrer"
                        : undefined
                    }
                  >
                    View experience details
                  </a>
                )}
              </div>
            </article>
          ))}
          {destination.sourceUrl && (
            <a
              className="chat-detail-link"
              href={destination.sourceUrl}
              target="_blank"
              rel="noreferrer"
            >
              Explore {destination.name}
            </a>
          )}
          <MediaGallery media={destination.media} />
        </section>
      ))}
    </div>
  );
}

export function MediaCards({ result }: { result: MediaSearchResult }) {
  if (!result.destinations.length) return null;

  return (
    <div className="chat-media-results">
      {result.destinations.map((destination) => (
        <section key={destination.slug}>
          <strong>
            {destination.name} <span>· {destination.countryName}</span>
          </strong>
          <MediaGallery media={destination.media} />
        </section>
      ))}
    </div>
  );
}

export function SourceLinks({
  result,
}: {
  result: OfficialInformationResult;
}) {
  const sources = result.sources.filter(
    (source, index, all) =>
      all.findIndex((candidate) => candidate.url === source.url) === index,
  );
  if (!sources.length) return null;

  return (
    <div className="chat-source-links">
      <span>From our website</span>
      {sources.slice(0, 3).map((source) => (
        <a
          key={source.url}
          href={source.url}
          target="_blank"
          rel="noreferrer"
        >
          {source.title}
        </a>
      ))}
    </div>
  );
}

export function BookingCard({
  draft,
}: {
  draft: BookingDraft;
}) {
  const minimumDate = new Date();
  minimumDate.setMinutes(
    minimumDate.getMinutes() - minimumDate.getTimezoneOffset(),
  );
  const minDate = minimumDate.toISOString().slice(0, 10);
  const [state, setState] = useState<"editing" | "saving" | "saved">("editing");
  const [guestCount, setGuestCount] = useState(1);
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const estimatedTotal =
    draft.pricingUnit.toLowerCase() === "per person"
      ? Number(draft.priceAmount) * guestCount
      : Number(draft.priceAmount);

  async function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.currentTarget);
    const parsed = bookingRequestSchema.safeParse({
      packageOptionId: draft.packageOptionId,
      expectedPriceAmount: draft.priceAmount,
      currencyCode: draft.currencyCode,
      bookingDate: formData.get("bookingDate"),
      guestCount: Number(formData.get("guestCount")),
      guestName: formData.get("guestName"),
      guestEmail: formData.get("guestEmail"),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Check your details.");
      return;
    }

    setState("saving");
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const responseBody: unknown = await response.json();
      if (!response.ok) {
        const message =
          typeof responseBody === "object" &&
          responseBody !== null &&
          "error" in responseBody &&
          typeof responseBody.error === "string"
            ? responseBody.error
            : "We couldn't save your request. Please try again.";
        throw new Error(message);
      }

      const result =
        typeof responseBody === "object" &&
        responseBody !== null &&
        "id" in responseBody &&
        typeof responseBody.id === "string"
          ? responseBody.id
          : "";
      if (!result) throw new Error("The server returned an invalid response.");
      setReference(result);
      setState("saved");
    } catch (submitError) {
      setState("editing");
      setError(
        submitError instanceof Error
          ? submitError.message
          : "We couldn't save your request. Please try again.",
      );
    }
  }

  return (
    <section className="chat-booking-card" aria-label="Booking request">
      {draft.imageUrl && (
        <Image
          src={draft.imageUrl}
          alt={draft.packageTitle}
          width={600}
          height={400}
          unoptimized
          loading="lazy"
        />
      )}
      <div className="chat-booking-content">
        <p className="chat-card-eyebrow">Booking request</p>
        <h4>{draft.packageTitle}</h4>
        <p>
          {draft.optionTitle} · {draft.destinationName}
        </p>
        <p className="chat-option-price">
          {formatPrice(draft.priceAmount, draft.currencyCode)}
          <span>{draft.pricingUnit}</span>
        </p>
        {draft.inclusions.length > 0 && (
          <ul className="chat-inclusions">
            {draft.inclusions.map((inclusion) => (
              <li key={inclusion}>{inclusion}</li>
            ))}
          </ul>
        )}
        {state === "saved" ? (
          <p className="chat-booking-success" role="status">
            Request received. It is not confirmed until our team checks
            availability. Reference: {reference.slice(0, 8)}
          </p>
        ) : (
          <form className="chat-booking-form" onSubmit={submitBooking}>
            <label>
              Preferred date
              <input
                name="bookingDate"
                type="date"
                min={minDate}
                required
              />
            </label>
            <label>
              Guests
              <select
                name="guestCount"
                value={guestCount}
                onChange={(event) => setGuestCount(Number(event.target.value))}
              >
                {Array.from({ length: 8 }, (_, index) => index + 1).map(
                  (count) => (
                    <option key={count} value={count}>
                      {count}
                    </option>
                  ),
                )}
              </select>
            </label>
            <p className="chat-booking-total">
              Estimated total: {formatPrice(estimatedTotal, draft.currencyCode)}
            </p>
            <label>
              Your name
              <input name="guestName" autoComplete="name" required />
            </label>
            <label>
              Email
              <input
                name="guestEmail"
                type="email"
                autoComplete="email"
                required
              />
            </label>
            <p className="chat-booking-note">
              This sends a request, not a confirmed reservation. Our team will
              check availability before confirming.
            </p>
            {error && (
              <p className="chat-form-error" role="alert">
                {error}
              </p>
            )}
            <button
              className="chat-card-action"
              type="submit"
              disabled={state === "saving"}
            >
              {state === "saving" ? "Sending request…" : "Confirm request"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
