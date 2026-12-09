ALTER TABLE "media_assets"
  ADD COLUMN "country_code" TEXT;

ALTER TABLE "media_assets"
  DROP CONSTRAINT "media_asset_has_parent";

UPDATE "media_assets" AS media
SET "country_code" = destination."country_code",
    "destination_id" = NULL
FROM "destinations" AS destination
WHERE media."destination_id" = destination."id"
  AND media."asset_type" = 'video';

ALTER TABLE "media_assets"
  ADD CONSTRAINT "media_asset_country_code_format"
    CHECK ("country_code" IS NULL OR "country_code" ~ '^[A-Z]{2}$'),
  ADD CONSTRAINT "media_asset_has_parent"
    CHECK (
      "destination_id" IS NOT NULL
      OR "package_id" IS NOT NULL
      OR "country_code" IS NOT NULL
    );

CREATE INDEX "media_assets_country_code_idx" ON "media_assets"("country_code");
