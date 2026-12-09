-- DropIndex
DROP INDEX "faqs_question_key";

-- AlterTable
ALTER TABLE "destinations" ADD COLUMN     "description" TEXT,
ADD COLUMN     "things_to_do_summary" TEXT;

-- AlterTable
ALTER TABLE "faqs" ADD COLUMN     "destination_id" UUID,
ADD COLUMN     "package_id" UUID,
ADD COLUMN     "source_page_id" UUID;

-- AlterTable
ALTER TABLE "packages" ADD COLUMN     "description" TEXT;

-- CreateTable
CREATE TABLE "source_pages" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "url" TEXT NOT NULL,
    "page_type" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "markdown" TEXT NOT NULL,
    "content_hash" TEXT NOT NULL,
    "crawl_id" TEXT,
    "metadata" JSONB,
    "links" JSONB,
    "image_urls" JSONB,
    "scraped_at" TIMESTAMPTZ(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "destination_id" UUID,
    "package_id" UUID,

    CONSTRAINT "source_pages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "knowledge_chunks" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "source_page_id" UUID NOT NULL,
    "chunk_index" INTEGER NOT NULL,
    "heading" TEXT,
    "section_type" TEXT NOT NULL,
    "content" TEXT NOT NULL,

    CONSTRAINT "knowledge_chunks_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "page_media_assets" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "source_page_id" UUID NOT NULL,
    "asset_type" TEXT NOT NULL,
    "asset_url" TEXT NOT NULL,
    "poster_url" TEXT,
    "title" TEXT,
    "alt_text" TEXT,
    "display_order" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "page_media_assets_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "destination_activities" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "destination_id" UUID NOT NULL,
    "source_page_id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "category" TEXT NOT NULL DEFAULT 'adventure',
    "image_url" TEXT,
    "image_alt" TEXT,
    "display_order" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "destination_activities_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "destination_memories" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "destination_id" UUID NOT NULL,
    "source_page_id" UUID NOT NULL,
    "event_date_label" TEXT,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "image_url" TEXT,
    "image_alt" TEXT,
    "display_order" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "destination_memories_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "package_options" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "package_id" UUID NOT NULL,
    "source_page_id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "price_amount" DECIMAL(10,2) NOT NULL,
    "currency_code" TEXT NOT NULL,
    "pricing_unit" TEXT NOT NULL DEFAULT 'per person',
    "image_url" TEXT,
    "display_order" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "package_options_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "package_inclusions" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "package_id" UUID NOT NULL,
    "package_option_id" UUID,
    "source_page_id" UUID NOT NULL,
    "label" TEXT NOT NULL,
    "included" BOOLEAN NOT NULL DEFAULT true,
    "display_order" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "package_inclusions_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "package_itinerary_steps" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "package_id" UUID NOT NULL,
    "source_page_id" UUID NOT NULL,
    "step_number" INTEGER NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "image_url" TEXT,
    "image_alt" TEXT,

    CONSTRAINT "package_itinerary_steps_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "blog_articles" (
    "id" UUID NOT NULL DEFAULT gen_random_uuid(),
    "source_page_id" UUID NOT NULL,
    "slug" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "excerpt" TEXT,
    "body" TEXT NOT NULL,
    "cover_image_url" TEXT,

    CONSTRAINT "blog_articles_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "source_pages_url_key" ON "source_pages"("url");

-- CreateIndex
CREATE INDEX "source_pages_page_type_scraped_at_idx" ON "source_pages"("page_type", "scraped_at");

-- CreateIndex
CREATE INDEX "source_pages_destination_id_idx" ON "source_pages"("destination_id");

-- CreateIndex
CREATE INDEX "source_pages_package_id_idx" ON "source_pages"("package_id");

-- CreateIndex
CREATE INDEX "knowledge_chunks_section_type_idx" ON "knowledge_chunks"("section_type");

-- CreateIndex
CREATE UNIQUE INDEX "knowledge_chunks_source_page_id_chunk_index_key" ON "knowledge_chunks"("source_page_id", "chunk_index");

-- CreateIndex
CREATE INDEX "page_media_assets_asset_type_idx" ON "page_media_assets"("asset_type");

-- CreateIndex
CREATE UNIQUE INDEX "page_media_assets_source_page_id_asset_url_key" ON "page_media_assets"("source_page_id", "asset_url");

-- CreateIndex
CREATE INDEX "destination_activities_destination_id_category_display_orde_idx" ON "destination_activities"("destination_id", "category", "display_order");

-- CreateIndex
CREATE UNIQUE INDEX "destination_activities_destination_id_title_key" ON "destination_activities"("destination_id", "title");

-- CreateIndex
CREATE INDEX "destination_memories_destination_id_display_order_idx" ON "destination_memories"("destination_id", "display_order");

-- CreateIndex
CREATE INDEX "package_options_package_id_display_order_idx" ON "package_options"("package_id", "display_order");

-- CreateIndex
CREATE UNIQUE INDEX "package_options_package_id_title_key" ON "package_options"("package_id", "title");

-- CreateIndex
CREATE INDEX "package_inclusions_package_id_included_display_order_idx" ON "package_inclusions"("package_id", "included", "display_order");

-- CreateIndex
CREATE INDEX "package_inclusions_package_option_id_idx" ON "package_inclusions"("package_option_id");

-- CreateIndex
CREATE UNIQUE INDEX "package_itinerary_steps_package_id_step_number_key" ON "package_itinerary_steps"("package_id", "step_number");

-- CreateIndex
CREATE UNIQUE INDEX "blog_articles_source_page_id_key" ON "blog_articles"("source_page_id");

-- CreateIndex
CREATE UNIQUE INDEX "blog_articles_slug_key" ON "blog_articles"("slug");

-- CreateIndex
CREATE INDEX "faqs_destination_id_display_order_idx" ON "faqs"("destination_id", "display_order");

-- CreateIndex
CREATE INDEX "faqs_package_id_display_order_idx" ON "faqs"("package_id", "display_order");

-- AddForeignKey
ALTER TABLE "faqs" ADD CONSTRAINT "faqs_destination_id_fkey" FOREIGN KEY ("destination_id") REFERENCES "destinations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "faqs" ADD CONSTRAINT "faqs_package_id_fkey" FOREIGN KEY ("package_id") REFERENCES "packages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "faqs" ADD CONSTRAINT "faqs_source_page_id_fkey" FOREIGN KEY ("source_page_id") REFERENCES "source_pages"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "source_pages" ADD CONSTRAINT "source_pages_destination_id_fkey" FOREIGN KEY ("destination_id") REFERENCES "destinations"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "source_pages" ADD CONSTRAINT "source_pages_package_id_fkey" FOREIGN KEY ("package_id") REFERENCES "packages"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "knowledge_chunks" ADD CONSTRAINT "knowledge_chunks_source_page_id_fkey" FOREIGN KEY ("source_page_id") REFERENCES "source_pages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "page_media_assets" ADD CONSTRAINT "page_media_assets_source_page_id_fkey" FOREIGN KEY ("source_page_id") REFERENCES "source_pages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "destination_activities" ADD CONSTRAINT "destination_activities_destination_id_fkey" FOREIGN KEY ("destination_id") REFERENCES "destinations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "destination_activities" ADD CONSTRAINT "destination_activities_source_page_id_fkey" FOREIGN KEY ("source_page_id") REFERENCES "source_pages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "destination_memories" ADD CONSTRAINT "destination_memories_destination_id_fkey" FOREIGN KEY ("destination_id") REFERENCES "destinations"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "destination_memories" ADD CONSTRAINT "destination_memories_source_page_id_fkey" FOREIGN KEY ("source_page_id") REFERENCES "source_pages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "package_options" ADD CONSTRAINT "package_options_package_id_fkey" FOREIGN KEY ("package_id") REFERENCES "packages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "package_options" ADD CONSTRAINT "package_options_source_page_id_fkey" FOREIGN KEY ("source_page_id") REFERENCES "source_pages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "package_inclusions" ADD CONSTRAINT "package_inclusions_package_id_fkey" FOREIGN KEY ("package_id") REFERENCES "packages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "package_inclusions" ADD CONSTRAINT "package_inclusions_package_option_id_fkey" FOREIGN KEY ("package_option_id") REFERENCES "package_options"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "package_inclusions" ADD CONSTRAINT "package_inclusions_source_page_id_fkey" FOREIGN KEY ("source_page_id") REFERENCES "source_pages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "package_itinerary_steps" ADD CONSTRAINT "package_itinerary_steps_package_id_fkey" FOREIGN KEY ("package_id") REFERENCES "packages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "package_itinerary_steps" ADD CONSTRAINT "package_itinerary_steps_source_page_id_fkey" FOREIGN KEY ("source_page_id") REFERENCES "source_pages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "blog_articles" ADD CONSTRAINT "blog_articles_source_page_id_fkey" FOREIGN KEY ("source_page_id") REFERENCES "source_pages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "source_pages"
  ADD CONSTRAINT "source_pages_page_type_allowed" CHECK (
    "page_type" IN ('homepage', 'destination', 'package', 'blog_index', 'blog', 'policy', 'other')
  );

ALTER TABLE "package_options"
  ADD COLUMN "badge" TEXT,
  ADD COLUMN "is_active" BOOLEAN NOT NULL DEFAULT true;

ALTER TABLE "page_media_assets"
  ADD CONSTRAINT "page_media_asset_type_allowed" CHECK ("asset_type" IN ('image', 'video'));

ALTER TABLE "package_options"
  ADD CONSTRAINT "package_options_price_positive" CHECK ("price_amount" > 0),
  ADD CONSTRAINT "package_options_currency_format" CHECK ("currency_code" ~ '^[A-Z]{3}$');

CREATE UNIQUE INDEX "faqs_global_question_key"
  ON "faqs" (lower("question"))
  WHERE "destination_id" IS NULL AND "package_id" IS NULL;

CREATE UNIQUE INDEX "faqs_destination_question_key"
  ON "faqs" ("destination_id", lower("question"))
  WHERE "destination_id" IS NOT NULL AND "package_id" IS NULL;

CREATE UNIQUE INDEX "faqs_package_question_key"
  ON "faqs" ("package_id", lower("question"))
  WHERE "package_id" IS NOT NULL;

CREATE INDEX "knowledge_chunks_search_idx"
  ON "knowledge_chunks"
  USING GIN (to_tsvector('english', coalesce("heading", '') || ' ' || "content"));

ALTER TABLE "source_pages" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "knowledge_chunks" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "page_media_assets" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "destination_activities" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "destination_memories" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "package_options" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "package_inclusions" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "package_itinerary_steps" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "blog_articles" ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE
  "source_pages",
  "knowledge_chunks",
  "page_media_assets",
  "destination_activities",
  "destination_memories",
  "package_options",
  "package_inclusions",
  "package_itinerary_steps",
  "blog_articles"
FROM anon, authenticated;
