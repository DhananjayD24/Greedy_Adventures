ALTER TABLE "bookings"
  ADD COLUMN "package_option_id" UUID,
  ALTER COLUMN "status" SET DEFAULT 'pending',
  ALTER COLUMN "confirmed_at" DROP NOT NULL,
  ALTER COLUMN "confirmed_at" DROP DEFAULT,
  DROP CONSTRAINT "bookings_status_allowed",
  ADD CONSTRAINT "bookings_status_allowed"
    CHECK ("status" IN ('pending', 'confirmed', 'cancelled'));

ALTER TABLE "bookings"
  ADD CONSTRAINT "bookings_package_option_id_fkey"
    FOREIGN KEY ("package_option_id")
    REFERENCES "package_options"("id")
    ON DELETE SET NULL
    ON UPDATE CASCADE;

CREATE INDEX "bookings_package_option_id_idx"
  ON "bookings"("package_option_id");

CREATE TABLE "contact_requests" (
  "id" UUID NOT NULL DEFAULT gen_random_uuid(),
  "name" TEXT NOT NULL,
  "phone" TEXT NOT NULL,
  "status" TEXT NOT NULL DEFAULT 'pending',
  "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

  CONSTRAINT "contact_requests_pkey" PRIMARY KEY ("id"),
  CONSTRAINT "contact_requests_name_not_empty" CHECK (length(trim("name")) > 1),
  CONSTRAINT "contact_requests_phone_format"
    CHECK ("phone" ~ '^[+0-9][+0-9(). -]{5,28}[0-9]$'),
  CONSTRAINT "contact_requests_status_allowed"
    CHECK ("status" IN ('pending', 'contacted', 'closed'))
);

CREATE INDEX "contact_requests_status_created_at_idx"
  ON "contact_requests"("status", "created_at");

ALTER TABLE "contact_requests" ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "contact_requests" FROM anon, authenticated;
