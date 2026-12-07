-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "destinations" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "slug" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "country_name" TEXT NOT NULL,
    "country_code" TEXT NOT NULL,
    "image_url" TEXT NOT NULL,
    "image_alt" TEXT NOT NULL,
    "flag_url" TEXT NOT NULL,
    "href" TEXT NOT NULL,
    "altitude_ft" INTEGER,
    "starting_price" DECIMAL(10,2),
    "starting_price_currency_code" TEXT,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "destinations_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "packages" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "destination_id" UUID NOT NULL,
    "slug" TEXT NOT NULL,
    "package_type" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "duration_label" TEXT NOT NULL,
    "price_amount" DECIMAL(10,2) NOT NULL,
    "currency_code" TEXT NOT NULL,
    "href" TEXT NOT NULL,
    "display_order" INTEGER NOT NULL DEFAULT 0,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "packages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "package_features" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "package_id" UUID NOT NULL,
    "label" TEXT NOT NULL,
    "icon_key" TEXT NOT NULL,
    "display_order" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "package_features_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "media_assets" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "destination_id" UUID,
    "package_id" UUID,
    "asset_type" TEXT NOT NULL,
    "asset_url" TEXT NOT NULL,
    "poster_url" TEXT,
    "title" TEXT,
    "alt_text" TEXT,
    "caption" TEXT,
    "is_primary" BOOLEAN NOT NULL DEFAULT false,
    "display_order" INTEGER NOT NULL DEFAULT 0,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "media_assets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "faqs" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "question" TEXT NOT NULL,
    "answer" TEXT NOT NULL,
    "display_order" INTEGER NOT NULL DEFAULT 0,
    "is_active" BOOLEAN NOT NULL DEFAULT true,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "faqs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "bookings" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "package_id" UUID NOT NULL,
    "booking_date" DATE NOT NULL,
    "guest_count" SMALLINT NOT NULL DEFAULT 1,
    "guest_name" TEXT,
    "guest_email" TEXT,
    "quoted_price_amount" DECIMAL(10,2) NOT NULL,
    "quoted_currency_code" TEXT NOT NULL,
    "status" TEXT NOT NULL DEFAULT 'confirmed',
    "confirmed_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "created_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "bookings_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "destinations_slug_key" ON "destinations"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "packages_slug_key" ON "packages"("slug");

-- CreateIndex
CREATE INDEX "packages_destination_id_idx" ON "packages"("destination_id");

-- CreateIndex
CREATE UNIQUE INDEX "package_features_package_id_label_key" ON "package_features"("package_id", "label");

-- CreateIndex
CREATE UNIQUE INDEX "media_assets_asset_url_key" ON "media_assets"("asset_url");

-- CreateIndex
CREATE INDEX "media_assets_destination_id_idx" ON "media_assets"("destination_id");

-- CreateIndex
CREATE INDEX "media_assets_package_id_idx" ON "media_assets"("package_id");

-- CreateIndex
CREATE UNIQUE INDEX "faqs_question_key" ON "faqs"("question");

-- CreateIndex
CREATE INDEX "bookings_package_id_idx" ON "bookings"("package_id");

-- CreateIndex
CREATE INDEX "bookings_booking_date_idx" ON "bookings"("booking_date");

-- AddForeignKey
ALTER TABLE "packages" ADD CONSTRAINT "packages_destination_id_fkey" FOREIGN KEY ("destination_id") REFERENCES "destinations"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "package_features" ADD CONSTRAINT "package_features_package_id_fkey" FOREIGN KEY ("package_id") REFERENCES "packages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "media_assets" ADD CONSTRAINT "media_assets_destination_id_fkey" FOREIGN KEY ("destination_id") REFERENCES "destinations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "media_assets" ADD CONSTRAINT "media_assets_package_id_fkey" FOREIGN KEY ("package_id") REFERENCES "packages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "bookings" ADD CONSTRAINT "bookings_package_id_fkey" FOREIGN KEY ("package_id") REFERENCES "packages"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- PostgreSQL checks not expressible in the Prisma schema.
ALTER TABLE "destinations"
  ADD CONSTRAINT "destination_country_code_format" CHECK ("country_code" ~ '^[A-Z]{2}$'),
  ADD CONSTRAINT "destination_altitude_positive" CHECK ("altitude_ft" IS NULL OR "altitude_ft" > 0),
  ADD CONSTRAINT "destination_price_positive" CHECK ("starting_price" IS NULL OR "starting_price" > 0),
  ADD CONSTRAINT "destination_price_currency_pair" CHECK (
    ("starting_price" IS NULL) = ("starting_price_currency_code" IS NULL)
  ),
  ADD CONSTRAINT "destination_currency_code_format" CHECK (
    "starting_price_currency_code" IS NULL
    OR "starting_price_currency_code" ~ '^[A-Z]{3}$'
  );

ALTER TABLE "packages"
  ADD CONSTRAINT "packages_type_allowed" CHECK ("package_type" IN ('experience', 'course')),
  ADD CONSTRAINT "packages_price_positive" CHECK ("price_amount" > 0),
  ADD CONSTRAINT "packages_currency_code_format" CHECK ("currency_code" ~ '^[A-Z]{3}$');

ALTER TABLE "media_assets"
  ADD CONSTRAINT "media_asset_type_allowed" CHECK ("asset_type" IN ('image', 'video')),
  ADD CONSTRAINT "media_asset_has_parent" CHECK (
    "destination_id" IS NOT NULL OR "package_id" IS NOT NULL
  ),
  ADD CONSTRAINT "primary_media_is_image" CHECK (
    NOT "is_primary" OR "asset_type" = 'image'
  );

CREATE UNIQUE INDEX "media_assets_one_primary_image_per_package"
  ON "media_assets"("package_id")
  WHERE "package_id" IS NOT NULL AND "is_primary";

ALTER TABLE "bookings"
  ADD CONSTRAINT "bookings_guest_count_positive" CHECK ("guest_count" > 0),
  ADD CONSTRAINT "bookings_quoted_price_positive" CHECK ("quoted_price_amount" > 0),
  ADD CONSTRAINT "bookings_currency_code_format" CHECK ("quoted_currency_code" ~ '^[A-Z]{3}$'),
  ADD CONSTRAINT "bookings_status_allowed" CHECK ("status" IN ('confirmed', 'cancelled')),
  ADD CONSTRAINT "booking_guest_email_format" CHECK (
    "guest_email" IS NULL
    OR "guest_email" ~* '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
  );

ALTER TABLE "destinations" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "packages" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "package_features" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "media_assets" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "faqs" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "bookings" ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can read active destinations"
  ON "destinations" FOR SELECT TO anon, authenticated
  USING ("is_active");

CREATE POLICY "Public can read active packages"
  ON "packages" FOR SELECT TO anon, authenticated
  USING ("is_active");

CREATE POLICY "Public can read package features"
  ON "package_features" FOR SELECT TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1
      FROM "packages"
      WHERE "packages"."id" = "package_features"."package_id"
        AND "packages"."is_active"
    )
  );

CREATE POLICY "Public can read active media"
  ON "media_assets" FOR SELECT TO anon, authenticated
  USING ("is_active");

CREATE POLICY "Public can read active FAQs"
  ON "faqs" FOR SELECT TO anon, authenticated
  USING ("is_active");

REVOKE ALL ON TABLE
  "destinations",
  "packages",
  "package_features",
  "media_assets",
  "faqs",
  "bookings"
FROM anon, authenticated;

GRANT SELECT ON TABLE
  "destinations",
  "packages",
  "package_features",
  "media_assets",
  "faqs"
TO anon, authenticated;

-- Bookings intentionally have no public policies; writes must go through a trusted server.
