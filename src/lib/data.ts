export type Destination = {
  name: string;
  image: string;
  alt: string;
  flag: string;
  href: string;
  specs: { label: string; value: string }[];
};

export type CourseMeta = { icon: string; label: string };

export type Course = {
  image: string;
  alt: string;
  tag: string;
  title: string;
  meta: CourseMeta[];
  price: string;
  countryFlag: string;
  countryName: string;
  href: string;
};

export type Reel = {
  video: string;
  poster: string;
  title: string;
  caption: string;
  countryName: string;
  flag: string;
};

export type Story = {
  href: string;
  image: string;
  alt: string;
  title: string;
};

export type Faq = { q: string; a: string };

export const navLinks = [
  { href: "#destinations", label: "Destinations" },
  { href: "#learn", label: "Learn" },
  { href: "/blog", label: "Blog" },
];

export const destinations: Destination[] = [
  {
    name: "Pattaya",
    image: "/media/destinations/pattaya.jpg",
    alt: "The carved wooden Sanctuary of Truth temple in Pattaya",
    flag: "/media/flags/th.svg",
    href: "/destinations/pattaya",
    specs: [
      { label: "Altitude", value: "13,000 ft" },
      { label: "From", value: "฿9,500" },
    ],
  },
  {
    name: "Nepal",
    image: "/media/destinations/nepal.jpg",
    alt: "The snow-capped Machapuchare peak above Pokhara, Nepal",
    flag: "/media/flags/np.svg",
    href: "/destinations/nepal",
    specs: [
      { label: "Altitude", value: "10,000 ft" },
      { label: "From", value: "US$400" },
    ],
  },
  {
    name: "Mount Abu",
    image: "/media/destinations/mount-abu.jpg",
    alt: "Nakki Lake and the hills of Mount Abu",
    flag: "/media/flags/in.svg",
    href: "/destinations/mount-abu",
    specs: [
      { label: "Altitude", value: "10,000 ft" },
      { label: "From", value: "₹29,999" },
    ],
  },
  {
    name: "Dubai",
    image: "/media/destinations/dubai.jpg",
    alt: "A tandem skydiver in freefall above Palm Jumeirah, Dubai",
    flag: "/media/flags/ae.svg",
    href: "/destinations/dubai",
    specs: [
      { label: "Altitude", value: "13,000 ft" },
      { label: "From", value: "AED 2,199" },
    ],
  },
  {
    name: "Indonesia",
    image: "/media/destinations/indonesia.jpg",
    alt: "A multi-tiered Balinese temple reflected in a calm lake in Bali, Indonesia",
    flag: "/media/flags/id.svg",
    href: "/destinations/indonesia",
    specs: [],
  },
  {
    name: "Russia",
    image: "/media/destinations/russia.jpg",
    alt: "Saint Basil's Cathedral in Moscow, Russia, lit up against the night sky",
    flag: "/media/flags/ru.svg",
    href: "/destinations/russia",
    specs: [],
  },
];

export const experiences: Course[] = [
  {
    image: "/media/experiences/palm-tandem.jpg",
    alt: "Arms out in freefall with Palm Jumeirah below",
    tag: "4 hours",
    title: "Palm Tandem Skydive",
    meta: [
      { icon: "map-pin", label: "Palm Dropzone, Dubai" },
      { icon: "camera", label: "Photos and edited video" },
    ],
    price: "AED 2,749",
    countryFlag: "/media/flags/ae-4x3.svg",
    countryName: "Dubai",
    href: "/destinations/dubai/palm-tandem-skydive-dubai",
  },
  {
    image: "/media/experiences/sea-view-pattaya.jpg",
    alt: "A tandem pair in freefall above the Pattaya coastline",
    tag: "4-5 hours",
    title: "Sea View Tandem Skydive – Pattaya",
    meta: [
      { icon: "mountains", label: "13,000 ft" },
      { icon: "timer", label: "60s freefall" },
    ],
    price: "฿9,500",
    countryFlag: "/media/flags/th-4x3.svg",
    countryName: "Pattaya",
    href: "/destinations/pattaya/sea-view-tandem-skydive-pattaya",
  },
  {
    image: "/media/experiences/mount-abu.jpg",
    alt: "Tandem freefall above Mount Abu",
    tag: "3–4 hours",
    title: "Tandem Skydive — Mount Abu, Rajasthan",
    meta: [
      { icon: "map-pin", label: "Mount Abu / Abu Road" },
      { icon: "airplane", label: "About 10,000 ft" },
    ],
    price: "₹35,400",
    countryFlag: "/media/flags/in-4x3.svg",
    countryName: "Mount Abu",
    href: "/destinations/mount-abu/mount-abu-tandem-skydiving",
  },
  {
    image: "/media/experiences/pokhara-nepal.jpg",
    alt: "Tandem pair in freefall with snow-covered mountains behind them",
    tag: "3 hours",
    title: "Tandem Skydive — Pokhara, Nepal",
    meta: [
      { icon: "mountains", label: "Annapurna and Phewa Lake" },
      { icon: "airplane", label: "13,000 ft, as advertised" },
    ],
    price: "$750",
    countryFlag: "/media/flags/np-4x3.svg",
    countryName: "Nepal",
    href: "/destinations/nepal/tandem-skydive-pokhara-nepal",
  },
];

export const courses: Course[] = [
  {
    image: "/media/courses/a-license.jpg",
    alt: "A solo student skydiver in freefall above the Pattaya coastline",
    tag: "16 days",
    title: "A License Course",
    meta: [
      { icon: "parachute", label: "25 Jumps" },
      { icon: "graduation-cap", label: "USPA A License" },
    ],
    price: "฿155,800",
    countryFlag: "/media/flags/th-4x3.svg",
    countryName: "Pattaya",
    href: "/destinations/pattaya/a-license-course-pattaya",
  },
  {
    image: "/media/courses/aff.jpg",
    alt: "A student skydiver in freefall with two instructors above the Pattaya coastline",
    tag: "8 days",
    title: "AFF Course",
    meta: [
      { icon: "parachute", label: "7 Jumps" },
      { icon: "backpack", label: "Equipment Included" },
    ],
    price: "฿85,800",
    countryFlag: "/media/flags/th-4x3.svg",
    countryName: "Pattaya",
    href: "/destinations/pattaya/aff-course-pattaya",
  },
];

export const reels: Reel[] = [
  {
    video: "/media/reels/thailand_tandem2.mp4",
    poster: "/media/reels/thailand_tandem2.jpg",
    title: "Tandem jump",
    caption: "Out the door at 13,000 ft and straight into the clouds.",
    countryName: "Thailand",
    flag: "/media/flags/th.svg",
  },
  {
    video: "/media/reels/india_tandem2.mp4",
    poster: "/media/reels/india_tandem2.jpg",
    title: "Tandem jump",
    caption: "Nervous on the ground, high-fives after.",
    countryName: "India",
    flag: "/media/flags/in.svg",
  },
  {
    video: "/media/reels/thailand_student_1.mp4",
    poster: "/media/reels/thailand_student_1.jpg",
    title: "A License course",
    caption: "First freefall, an instructor holding on.",
    countryName: "Thailand",
    flag: "/media/flags/th.svg",
  },
  {
    video: "/media/reels/russia_windtunnel.mp4",
    poster: "/media/reels/russia_windtunnel.jpg",
    title: "Wind tunnel",
    caption: "Head-down flying indoors, no plane needed.",
    countryName: "Russia",
    flag: "/media/flags/ru.svg",
  },
  {
    video: "/media/reels/thailand3.mp4",
    poster: "/media/reels/thailand3.jpg",
    title: "Tandem jump",
    caption: "Pulling faces in the plane, all smiles under canopy.",
    countryName: "Thailand",
    flag: "/media/flags/th.svg",
  },
  {
    video: "/media/reels/india_tandem.mp4",
    poster: "/media/reels/india_tandem.jpg",
    title: "Tandem jump",
    caption: "A first jump with friends and a soft landing.",
    countryName: "India",
    flag: "/media/flags/in.svg",
  },
  {
    video: "/media/reels/russia_tandem.mp4",
    poster: "/media/reels/russia_tandem.jpg",
    title: "Student course",
    caption: "Under canopy, then a first landing on the field.",
    countryName: "Russia",
    flag: "/media/flags/ru.svg",
  },
  {
    video: "/media/reels/thailand_student_2.mp4",
    poster: "/media/reels/thailand_student_2.jpg",
    title: "A License course",
    caption: "Flying solo above the Thai coast.",
    countryName: "Thailand",
    flag: "/media/flags/th.svg",
  },
  {
    video: "/media/reels/russia_student2.mp4",
    poster: "/media/reels/russia_student2.jpg",
    title: "Student course",
    caption: "Ground drills first, then the wind tunnel.",
    countryName: "Russia",
    flag: "/media/flags/ru.svg",
  },
  {
    video: "/media/reels/thailand_tandem.mp4",
    poster: "/media/reels/thailand_tandem.jpg",
    title: "Tandem jump",
    caption: "Thumbs up at the door, then a minute of freefall.",
    countryName: "Thailand",
    flag: "/media/flags/th.svg",
  },
  {
    video: "/media/reels/russia_student.mp4",
    poster: "/media/reels/russia_student.jpg",
    title: "Student course",
    caption: "Just landed and still laughing.",
    countryName: "Russia",
    flag: "/media/flags/ru.svg",
  },
];

export const stories: Story[] = [
  {
    href: "/blog/skydiving-in-dubai-palm-dropzone",
    image: "/media/blog/dubai.webp",
    alt: "A smiling tandem pair in freefall, arms out, with Palm Jumeirah far below",
    title: "Skydiving in Dubai: Ultimate Guide to Palm Dropzone",
  },
  {
    href: "/blog/what-is-aff-course",
    image: "/media/blog/aff.webp",
    alt: "An AFF student in a green rig held by two instructors in freefall, high above fields under a blue sky",
    title:
      "What is an AFF Course? Your Complete Guide to Learning Solo Skydiving",
  },
  {
    href: "/blog/skydiving-nepal-pokhara",
    image: "/media/blog/nepal.webp",
    alt: "A tandem pair in freefall with the snow-capped Annapurna range behind",
    title: "Skydiving in Nepal: Complete Guide to Pokhara",
  },
];

export const faqs: Faq[] = [
  {
    q: "Do I need any experience to do a tandem jump?",
    a: "None at all. You jump strapped to a licensed tandem instructor who handles the parachute, so your only job is to enjoy the view. A short briefing on the ground covers everything you need to know.",
  },
  {
    q: "How old do I have to be?",
    a: "You must be at least 18 for a tandem or solo jump, and there is no upper age limit. If you are over 65 we simply ask for a doctor's note confirming you are fit to jump.",
  },
  {
    q: "What happens if the weather is bad?",
    a: "Safety comes first, so we may delay your jump or reschedule it. Weather reschedules are free, and if we cannot find another date that works for you we refund your deposit.",
  },
  {
    q: "Is there a weight limit?",
    a: "Most dropzones set a limit around 100 kg (220 lb), which can vary by location and equipment. Let us know your weight when booking and we will match you with a dropzone that can accommodate you.",
  },
  {
    q: "What should I wear and bring?",
    a: "Wear comfortable, close-fitting clothes and trainers. Avoid loose footwear, jewellery or anything that could fly off. We provide the jumpsuit, harness, goggles and helmet, and your photos and video are included on most jumps.",
  },
  {
    q: "How long does the whole experience take?",
    a: "Plan for around half a day. That includes check-in, briefing, gearing up and waiting for the right conditions. The jump itself is quick — the freefall lasts about a minute and the canopy ride a few minutes more.",
  },
];
