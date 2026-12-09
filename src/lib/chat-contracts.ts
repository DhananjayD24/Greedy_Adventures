import { z } from "zod";

const imageUrlSchema = z.string().min(1);

const mediaCardSchema = z.object({
  assetType: z.enum(["image", "video"]),
  assetUrl: imageUrlSchema,
  posterUrl: imageUrlSchema.nullable(),
  title: z.string().nullable(),
  altText: z.string().nullable(),
  caption: z.string().nullable(),
  scopeLabel: z.string(),
});

const packageOptionCardSchema = z.object({
  id: z.string().uuid(),
  title: z.string(),
  badge: z.string().nullable(),
  priceAmount: z.string(),
  currencyCode: z.string(),
  pricingUnit: z.string(),
  imageUrl: imageUrlSchema.nullable(),
  inclusions: z.array(z.string()),
});

export const adventureSearchResultSchema = z.object({
  destinations: z.array(
    z.object({
      slug: z.string(),
      name: z.string(),
      countryName: z.string(),
      description: z.string().nullable(),
      imageUrl: imageUrlSchema.nullable(),
      imageAlt: z.string().nullable(),
      sourceUrl: z.string().url().nullable(),
      activities: z.array(
        z.object({
          title: z.string(),
          description: z.string().nullable(),
          imageUrl: imageUrlSchema.nullable(),
          imageAlt: z.string().nullable(),
        }),
      ),
      packages: z.array(
        z.object({
          title: z.string(),
          id: z.string().uuid(),
          packageType: z.string(),
          description: z.string().nullable(),
          durationLabel: z.string(),
          href: z.string(),
          imageUrl: imageUrlSchema.nullable(),
          options: z.array(packageOptionCardSchema),
        }),
      ),
      media: z.array(mediaCardSchema),
    }),
  ),
});

export const officialInformationResultSchema = z.object({
  sources: z.array(
    z.object({
      title: z.string(),
      url: z.string().url(),
      heading: z.string().nullable(),
      excerpt: z.string(),
    }),
  ),
});

export const mediaSearchResultSchema = z.object({
  destinations: z.array(
    z.object({
      slug: z.string(),
      name: z.string(),
      countryName: z.string(),
      media: z.array(mediaCardSchema),
    }),
  ),
});

export const bookingDraftSchema = z.object({
  packageOptionId: z.string().uuid(),
  packageId: z.string().uuid(),
  packageTitle: z.string(),
  optionTitle: z.string(),
  destinationName: z.string(),
  priceAmount: z.string(),
  currencyCode: z.string(),
  pricingUnit: z.string(),
  imageUrl: imageUrlSchema.nullable(),
  inclusions: z.array(z.string()),
});

export const bookingRequestSchema = z.object({
  packageOptionId: z.string().uuid(),
  expectedPriceAmount: z.string().regex(/^\d+(?:\.\d{1,2})?$/),
  currencyCode: z.string().regex(/^[A-Z]{3}$/),
  bookingDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  guestCount: z.number().int().min(1).max(8),
  guestName: z.string().trim().min(2).max(100),
  guestEmail: z.string().trim().email().max(254),
});

export const contactRequestSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[+0-9][+0-9(). -]{5,28}[0-9]$/, "Enter a valid phone number."),
});

export type AdventureSearchResult = z.infer<
  typeof adventureSearchResultSchema
>;
export type OfficialInformationResult = z.infer<
  typeof officialInformationResultSchema
>;
export type MediaSearchResult = z.infer<typeof mediaSearchResultSchema>;
export type BookingDraft = z.infer<typeof bookingDraftSchema>;
