import { mockups } from "@/lib/assets";

export type NavLink = { label: string; href: string };

export const navLinks: NavLink[] = [
  { label: "Features", href: "#features" },
  { label: "Security", href: "#security" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const hero = {
  description:
    "Track your spending, stay on budget and save for your goals. One simple app for iOS and Android, free during beta.",
  descriptionMobile:
    "Track your spending, stay on budget and save for your goals. iOS and Android, free during beta.",
  primaryCta: "Join the waitlist",
  secondaryCta: "See features",
};

export type CategoryGlyph = { src: string; className: string };
export type Category = {
  id: string;
  label: string;
  bgClass: string;
  glyphs: CategoryGlyph[];
};

export const categories: Category[] = [
  { id: "food", label: "Food & Drink", bgClass: "bg-cat-food", glyphs: [{ src: "/assets/categories/food.svg", className: "inset-[8.33%_12.5%]" }] },
  { id: "transport", label: "Transport", bgClass: "bg-cat-transport", glyphs: [{ src: "/assets/categories/transport.svg", className: "inset-[8.33%_8.33%_8.33%_16.67%]" }] },
  { id: "shopping", label: "Shopping", bgClass: "bg-cat-shopping", glyphs: [{ src: "/assets/categories/shopping.svg", className: "inset-[8.33%_12.5%_8.33%_4.17%]" }] },
  { id: "health", label: "Health", bgClass: "bg-cat-health", glyphs: [{ src: "/assets/categories/health.svg", className: "inset-[12.5%_8.28%]" }] },
  { id: "housing", label: "Housing", bgClass: "bg-cat-housing", glyphs: [{ src: "/assets/categories/housing.svg", className: "inset-[12.5%_8.33%_16.67%_8.33%]" }] },
  { id: "subscriptions", label: "Subscriptions", bgClass: "bg-cat-subscriptions", glyphs: [{ src: "/assets/categories/subscriptions.svg", className: "inset-[8.33%]" }] },
  { id: "entertainment", label: "Entertainment", bgClass: "bg-cat-entertainment", glyphs: [{ src: "/assets/categories/film-a.svg", className: "inset-[18.43%_21.93%]" }, { src: "/assets/categories/film-b.svg", className: "inset-[18.77%_22.24%]" }] },
  { id: "education", label: "Education", bgClass: "bg-cat-education", glyphs: [{ src: "/assets/categories/education.svg", className: "inset-[-5%]" }] },
  { id: "income", label: "Income", bgClass: "bg-cat-income", glyphs: [{ src: "/assets/categories/income.svg", className: "inset-[14.06%_1.56%]" }] },
  { id: "investment", label: "Investment Return", bgClass: "bg-cat-investment", glyphs: [{ src: "/assets/categories/investment.svg", className: "inset-[-5%]" }] },
];

export const waitlist = {
  titleStrong: "Be first to try Pondavo.",
  titleSubtle: "Join the waitlist and we'll email you when your beta build is ready.",
  emailPlaceholder: "you@example.com",
  platforms: ["iOS", "Android"],
  submit: "Join the waitlist",
  note: "No spam. We'll only email you about the beta.",
};

export type Feature = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  /** Mobile card height class (design uses 300 / 330) */
  mobileHeightClass: string;
};

export const featuresIntro = {
  title: "Everything your money needs, in one app.",
  description: "Four things Pondavo does every day, so you don't have to think about them.",
};

export const features: Feature[] = [
  {
    id: "log",
    title: "Log it in seconds",
    description: 'Type "lunch 35k". The AI drafts the record, you confirm.',
    image: mockups.aiChat,
    imageAlt: "AI chat screen drafting a Food · Lunch expense of Rp35,000",
    mobileHeightClass: "h-[300px]",
  },
  {
    id: "budgets",
    title: "Budgets that keep you on track",
    description: "See what's left for the day, week or month.",
    image: mockups.budget,
    imageAlt: "Budget list screen showing monthly and weekly budgets",
    mobileHeightClass: "h-[300px]",
  },
  {
    id: "goals",
    title: "Save for what matters",
    description: "Watch every top-up move you closer to the goal.",
    image: mockups.goals,
    imageAlt: "Goals screen with progress bars for each savings goal",
    mobileHeightClass: "h-[330px]",
  },
  {
    id: "wallets",
    title: "All your wallets, one view",
    description: "Banks, e-wallets and cash in one real balance.",
    image: mockups.accounts,
    imageAlt: "Accounts screen showing total assets and wallet balances",
    mobileHeightClass: "h-[330px]",
  },
];

export const security = {
  title: "Your money data stays yours.",
  bodyDesktop:
    "You add your data yourself, so Pondavo never asks for your bank username or password. Everything is encrypted while it travels to our servers and while it's stored.",
  bodyMobile:
    "You add your data yourself, so Pondavo never asks for your bank login. It's encrypted on the way to our servers and while stored.",
  claims: [
    { title: "No bank login needed", description: "Pondavo never connects to your bank." },
    {
      title: "Encrypted in transit and at rest",
      description: "On the way to our servers, and while stored.",
    },
  ],
};

export const pricing = {
  title: "What the beta costs",
  description: "Pricing will be announced before the beta ends. Waitlist members hear first.",
  badge: "Beta",
  price: "Free",
  priceNote: "for the whole beta",
  included: [
    "AI logging",
    "Budgets for every category",
    "Savings goals",
    "All your wallets in one view",
  ],
  cta: "Join the waitlist",
};

export const faq = {
  title: "Questions, answered",
  items: [
    {
      question: "What is Pondavo?",
      answer:
        "Pondavo is a personal finance app that helps you track spending, set budgets and save for goals, all in one place.",
    },
    // Answers below are not in the Figma file (only the first item is). They restate
    // facts already on the page; replace with final copy when available.
    {
      question: "When does the beta start, and how do I get access?",
      answer: "Join the waitlist and we'll email you as soon as your beta build is ready.",
    },
    {
      question: "Is it free?",
      answer:
        "Yes. Pondavo is free for the whole beta. Pricing will be announced before the beta ends, and waitlist members hear first.",
    },
    {
      question: "Which platforms are supported?",
      answer: "Pondavo is coming to iOS and Android. Pick your platform when you join the waitlist.",
    },
    {
      question: "Do I need to connect my bank account?",
      answer: "No. You add your data yourself, so Pondavo never asks for your bank username or password.",
    },
    {
      question: "Is my data safe?",
      answer: "Everything is encrypted while it travels to our servers and while it's stored.",
    },
    {
      question: "Will Pondavo be available in Bahasa Indonesia?",
      answer: "We'll share language support details with waitlist members before launch.",
    },
  ] as Array<{ question: string; answer: string }>,
  contact: { lead: "Still have questions? Write to", email: "hello@pondavo.com" },
};

export const finalCta = {
  title: "Make money simpler.",
  description: "The beta is free. Join and we'll email you when it's ready.",
  primary: "Join the waitlist",
  secondary: "See pricing",
  /** category ids shown in the icon row (desktop shows 5, same on mobile) */
  icons: ["food", "transport", "shopping", "health", "housing"],
};

export const footer = {
  brand: "Pondavo",
  tagline: "Personal finance, made easier.",
  columns: [
    {
      title: "Product",
      links: [
        { label: "Features", href: "#features" },
        { label: "Security", href: "#security" },
        { label: "Pricing", href: "#pricing" },
        { label: "FAQ", href: "#faq" },
      ],
    },
    {
      title: "Contact",
      links: [
        { label: "hello@pondavo.com", href: "mailto:hello@pondavo.com" },
        { label: "Join the waitlist", href: "#waitlist", desktopOnly: true },
      ],
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "#" },
        { label: "Terms", href: "#" },
      ],
    },
  ],
  copyright: "© 2026 Pondavo",
};
