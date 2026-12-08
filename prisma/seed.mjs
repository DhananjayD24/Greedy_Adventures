import { PrismaClient } from "@prisma/client";
import { importSiteContent } from "./import-site-content.mjs";

const prisma = new PrismaClient();

const destinations = [
  {
    slug: "pattaya",
    name: "Pattaya",
    countryName: "Thailand",
    countryCode: "TH",
    imageUrl: "/media/destinations/pattaya.jpg",
    imageAlt: "The carved wooden Sanctuary of Truth temple in Pattaya",
    flagUrl: "/media/flags/th.svg",
    href: "/destinations/pattaya",
    altitudeFt: 13000,
    startingPrice: 9500,
    startingPriceCurrencyCode: "THB",
  },
  {
    slug: "nepal",
    name: "Nepal",
    countryName: "Nepal",
    countryCode: "NP",
    imageUrl: "/media/destinations/nepal.jpg",
    imageAlt: "The snow-capped Machapuchare peak above Pokhara, Nepal",
    flagUrl: "/media/flags/np.svg",
    href: "/destinations/nepal",
    altitudeFt: 10000,
    startingPrice: 400,
    startingPriceCurrencyCode: "USD",
  },
  {
    slug: "mount-abu",
    name: "Mount Abu",
    countryName: "India",
    countryCode: "IN",
    imageUrl: "/media/destinations/mount-abu.jpg",
    imageAlt: "Nakki Lake and the hills of Mount Abu",
    flagUrl: "/media/flags/in.svg",
    href: "/destinations/mount-abu",
    altitudeFt: 10000,
    startingPrice: 29999,
    startingPriceCurrencyCode: "INR",
  },
  {
    slug: "dubai",
    name: "Dubai",
    countryName: "United Arab Emirates",
    countryCode: "AE",
    imageUrl: "/media/destinations/dubai.jpg",
    imageAlt: "A tandem skydiver in freefall above Palm Jumeirah, Dubai",
    flagUrl: "/media/flags/ae.svg",
    href: "/destinations/dubai",
    altitudeFt: 13000,
    startingPrice: 2199,
    startingPriceCurrencyCode: "AED",
  },
  {
    slug: "indonesia",
    name: "Indonesia",
    countryName: "Indonesia",
    countryCode: "ID",
    imageUrl: "/media/destinations/indonesia.jpg",
    imageAlt:
      "A multi-tiered Balinese temple reflected in a calm lake in Bali, Indonesia",
    flagUrl: "/media/flags/id.svg",
    href: "/destinations/indonesia",
    altitudeFt: null,
    startingPrice: null,
    startingPriceCurrencyCode: null,
  },
  {
    slug: "russia",
    name: "Russia",
    countryName: "Russia",
    countryCode: "RU",
    imageUrl: "/media/destinations/russia.jpg",
    imageAlt:
      "Saint Basil's Cathedral in Moscow, Russia, lit up against the night sky",
    flagUrl: "/media/flags/ru.svg",
    href: "/destinations/russia",
    altitudeFt: null,
    startingPrice: null,
    startingPriceCurrencyCode: null,
  },
];

const packages = [
  {
    destinationSlug: "dubai",
    slug: "palm-tandem-skydive",
    packageType: "experience",
    title: "Palm Tandem Skydive",
    durationLabel: "4 hours",
    priceAmount: 2749,
    currencyCode: "AED",
    href: "/destinations/dubai/palm-tandem-skydive-dubai",
    displayOrder: 1,
    features: [
      { label: "Palm Dropzone, Dubai", iconKey: "map-pin" },
      { label: "Photos and edited video", iconKey: "camera" },
    ],
    imageUrl: "/media/experiences/palm-tandem.jpg",
    imageAlt: "Arms out in freefall with Palm Jumeirah below",
  },
  {
    destinationSlug: "pattaya",
    slug: "sea-view-tandem-skydive-pattaya",
    packageType: "experience",
    title: "Sea View Tandem Skydive – Pattaya",
    durationLabel: "4-5 hours",
    priceAmount: 9500,
    currencyCode: "THB",
    href: "/destinations/pattaya/sea-view-tandem-skydive-pattaya",
    displayOrder: 2,
    features: [
      { label: "13,000 ft", iconKey: "mountains" },
      { label: "60s freefall", iconKey: "timer" },
    ],
    imageUrl: "/media/experiences/sea-view-pattaya.jpg",
    imageAlt: "A tandem pair in freefall above the Pattaya coastline",
  },
  {
    destinationSlug: "mount-abu",
    slug: "tandem-skydive-mount-abu",
    packageType: "experience",
    title: "Tandem Skydive — Mount Abu, Rajasthan",
    durationLabel: "3–4 hours",
    priceAmount: 35400,
    currencyCode: "INR",
    href: "/destinations/mount-abu/mount-abu-tandem-skydiving",
    displayOrder: 3,
    features: [
      { label: "Mount Abu / Abu Road", iconKey: "map-pin" },
      { label: "About 10,000 ft", iconKey: "airplane" },
    ],
    imageUrl: "/media/experiences/mount-abu.jpg",
    imageAlt: "Tandem freefall above Mount Abu",
  },
  {
    destinationSlug: "nepal",
    slug: "tandem-skydive-pokhara-nepal",
    packageType: "experience",
    title: "Tandem Skydive — Pokhara, Nepal",
    durationLabel: "3 hours",
    priceAmount: 750,
    currencyCode: "USD",
    href: "/destinations/nepal/tandem-skydive-pokhara-nepal",
    displayOrder: 4,
    features: [
      { label: "Annapurna and Phewa Lake", iconKey: "mountains" },
      { label: "13,000 ft, as advertised", iconKey: "airplane" },
    ],
    imageUrl: "/media/experiences/pokhara-nepal.jpg",
    imageAlt: "Tandem pair in freefall with snow-covered mountains behind them",
  },
  {
    destinationSlug: "pattaya",
    slug: "a-license-course-pattaya",
    packageType: "course",
    title: "A License Course",
    durationLabel: "16 days",
    priceAmount: 155800,
    currencyCode: "THB",
    href: "/destinations/pattaya/a-license-course-pattaya",
    displayOrder: 5,
    features: [
      { label: "25 Jumps", iconKey: "parachute" },
      { label: "USPA A License", iconKey: "graduation-cap" },
    ],
    imageUrl: "/media/courses/a-license.jpg",
    imageAlt: "A solo student skydiver in freefall above the Pattaya coastline",
  },
  {
    destinationSlug: "pattaya",
    slug: "aff-course-pattaya",
    packageType: "course",
    title: "AFF Course",
    durationLabel: "8 days",
    priceAmount: 85800,
    currencyCode: "THB",
    href: "/destinations/pattaya/aff-course-pattaya",
    displayOrder: 6,
    features: [
      { label: "7 Jumps", iconKey: "parachute" },
      { label: "Equipment Included", iconKey: "backpack" },
    ],
    imageUrl: "/media/courses/aff.jpg",
    imageAlt:
      "A student skydiver in freefall with two instructors above the Pattaya coastline",
  },
];

const videos = [
  {
    countryCode: "TH",
    assetUrl: "/media/reels/thailand_tandem2.mp4",
    posterUrl: "/media/reels/thailand_tandem2.jpg",
    title: "Tandem jump",
    caption: "Out the door at 13,000 ft and straight into the clouds.",
    displayOrder: 1,
  },
  {
    countryCode: "IN",
    assetUrl: "/media/reels/india_tandem2.mp4",
    posterUrl: "/media/reels/india_tandem2.jpg",
    title: "Tandem jump",
    caption: "Nervous on the ground, high-fives after.",
    displayOrder: 2,
  },
  {
    countryCode: "TH",
    assetUrl: "/media/reels/thailand_student_1.mp4",
    posterUrl: "/media/reels/thailand_student_1.jpg",
    title: "A License course",
    caption: "First freefall, an instructor holding on.",
    displayOrder: 3,
  },
  {
    countryCode: "RU",
    assetUrl: "/media/reels/russia_windtunnel.mp4",
    posterUrl: "/media/reels/russia_windtunnel.jpg",
    title: "Wind tunnel",
    caption: "Head-down flying indoors, no plane needed.",
    displayOrder: 4,
  },
  {
    countryCode: "TH",
    assetUrl: "/media/reels/thailand3.mp4",
    posterUrl: "/media/reels/thailand3.jpg",
    title: "Tandem jump",
    caption: "Pulling faces in the plane, all smiles under canopy.",
    displayOrder: 5,
  },
  {
    countryCode: "IN",
    assetUrl: "/media/reels/india_tandem.mp4",
    posterUrl: "/media/reels/india_tandem.jpg",
    title: "Tandem jump",
    caption: "A first jump with friends and a soft landing.",
    displayOrder: 6,
  },
  {
    countryCode: "RU",
    assetUrl: "/media/reels/russia_tandem.mp4",
    posterUrl: "/media/reels/russia_tandem.jpg",
    title: "Student course",
    caption: "Under canopy, then a first landing on the field.",
    displayOrder: 7,
  },
  {
    countryCode: "TH",
    assetUrl: "/media/reels/thailand_student_2.mp4",
    posterUrl: "/media/reels/thailand_student_2.jpg",
    title: "A License course",
    caption: "Flying solo above the Thai coast.",
    displayOrder: 8,
  },
  {
    countryCode: "RU",
    assetUrl: "/media/reels/russia_student2.mp4",
    posterUrl: "/media/reels/russia_student2.jpg",
    title: "Student course",
    caption: "Ground drills first, then the wind tunnel.",
    displayOrder: 9,
  },
  {
    countryCode: "TH",
    assetUrl: "/media/reels/thailand_tandem.mp4",
    posterUrl: "/media/reels/thailand_tandem.jpg",
    title: "Tandem jump",
    caption: "Thumbs up at the door, then a minute of freefall.",
    displayOrder: 10,
  },
  {
    countryCode: "RU",
    assetUrl: "/media/reels/russia_student.mp4",
    posterUrl: "/media/reels/russia_student.jpg",
    title: "Student course",
    caption: "Just landed and still laughing.",
    displayOrder: 11,
  },
];

const faqs = [
  {
    question: "Do I need any experience to do a tandem jump?",
    answer:
      "None at all. You jump strapped to a licensed tandem instructor who handles the parachute, so your only job is to enjoy the view. A short briefing on the ground covers everything you need to know.",
    displayOrder: 1,
  },
  {
    question: "How old do I have to be?",
    answer:
      "You must be at least 18 for a tandem or solo jump, and there is no upper age limit. If you are over 65 we simply ask for a doctor's note confirming you are fit to jump.",
    displayOrder: 2,
  },
  {
    question: "What happens if the weather is bad?",
    answer:
      "Safety comes first, so we may delay your jump or reschedule it. Weather reschedules are free, and if we cannot find another date that works for you we refund your deposit.",
    displayOrder: 3,
  },
  {
    question: "Is there a weight limit?",
    answer:
      "Most dropzones set a limit around 100 kg (220 lb), which can vary by location and equipment. Let us know your weight when booking and we will match you with a dropzone that can accommodate you.",
    displayOrder: 4,
  },
  {
    question: "What should I wear and bring?",
    answer:
      "Wear comfortable, close-fitting clothes and trainers. Avoid loose footwear, jewellery or anything that could fly off. We provide the jumpsuit, harness, goggles and helmet, and your photos and video are included on most jumps.",
    displayOrder: 5,
  },
  {
    question: "How long does the whole experience take?",
    answer:
      "Plan for around half a day. That includes check-in, briefing, gearing up and waiting for the right conditions. The jump itself is quick — the freefall lasts about a minute and the canopy ride a few minutes more.",
    displayOrder: 6,
  },
];

async function seed() {
  for (const destination of destinations) {
    const { slug, ...data } = destination;
    await prisma.destination.upsert({
      where: { slug },
      update: data,
      create: { slug, ...data },
    });
  }

  const savedDestinations = await prisma.destination.findMany({
    select: { id: true, slug: true },
  });
  const destinationIds = new Map(
    savedDestinations.map((destination) => [destination.slug, destination.id]),
  );

  for (const item of packages) {
    const {
      destinationSlug,
      features,
      imageUrl,
      imageAlt,
      slug,
      ...packageData
    } = item;
    const destinationId = destinationIds.get(destinationSlug);
    if (!destinationId) {
      throw new Error(`Missing seeded destination: ${destinationSlug}`);
    }

    const savedPackage = await prisma.package.upsert({
      where: { slug },
      update: { ...packageData, destinationId },
      create: { slug, ...packageData, destinationId },
    });

    await prisma.packageFeature.deleteMany({
      where: { packageId: savedPackage.id },
    });
    await prisma.packageFeature.createMany({
      data: features.map((feature, index) => ({
        ...feature,
        packageId: savedPackage.id,
        displayOrder: index + 1,
      })),
    });

    await prisma.mediaAsset.upsert({
      where: { assetUrl: imageUrl },
      update: {
        packageId: savedPackage.id,
        assetType: "image",
        title: savedPackage.title,
        altText: imageAlt,
        isPrimary: true,
        displayOrder: 1,
      },
      create: {
        packageId: savedPackage.id,
        assetType: "image",
        assetUrl: imageUrl,
        title: savedPackage.title,
        altText: imageAlt,
        isPrimary: true,
        displayOrder: 1,
      },
    });
  }

  for (const video of videos) {
    const data = {
      assetUrl: video.assetUrl,
      countryCode: video.countryCode,
      posterUrl: video.posterUrl,
      title: video.title,
      caption: video.caption,
      displayOrder: video.displayOrder,
    };
    await prisma.mediaAsset.upsert({
      where: { assetUrl: video.assetUrl },
      update: { ...data, destinationId: null, assetType: "video" },
      create: { ...data, destinationId: null, assetType: "video" },
    });
  }

  for (const faq of faqs) {
    const existing = await prisma.faq.findFirst({
      where: {
        question: { equals: faq.question, mode: "insensitive" },
        destinationId: null,
        packageId: null,
      },
    });
    if (existing) {
      await prisma.faq.update({
        where: { id: existing.id },
        data: { answer: faq.answer, displayOrder: faq.displayOrder, isActive: true },
      });
    } else {
      await prisma.faq.create({
        data: {
          question: faq.question,
          answer: faq.answer,
          displayOrder: faq.displayOrder,
        },
      });
    }
  }

  const imported = await importSiteContent(prisma);
  console.log(
    `Seeded ${destinations.length} destinations, ${packages.length} packages, ${packages.length + videos.length} legacy media assets, and ${faqs.length} starter FAQs.`,
  );
  console.log("Imported scraped website content:", imported);
}

seed()
  .catch((error) => {
    console.error("Prisma seed failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
