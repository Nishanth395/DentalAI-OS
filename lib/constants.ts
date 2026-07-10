import type { NavItem, SidebarGroup, PricingPlan, DentalService } from "@/types";

// ================================================
// App Config
// ================================================
export const APP_NAME = "DentalAI OS";
export const APP_TAGLINE = "The Complete Operating System for Modern Dental Clinics";
export const APP_DESCRIPTION =
  "AI-powered dental clinic management — appointments, patient records, billing, analytics, and more in one unified platform.";
export const APP_URL = "https://dentalai-os.com";

// ================================================
// Navigation Links (Marketing)
// ================================================
export const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      {
        label: "Dental Checkup",
        href: "/services#checkup",
        description: "Comprehensive oral health evaluation",
      },
      {
        label: "Teeth Whitening",
        href: "/services#whitening",
        description: "Professional whitening treatments",
      },
      {
        label: "Orthodontics",
        href: "/services#orthodontics",
        description: "Braces and aligner solutions",
      },
      {
        label: "Dental Implants",
        href: "/services#implants",
        description: "Permanent tooth replacement",
      },
    ],
  },
  { label: "Doctors", href: "/doctors" },
  { label: "Gallery", href: "/gallery" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

// ================================================
// Dashboard Sidebar — Groups
// ================================================
export const DASHBOARD_SIDEBAR_GROUPS: SidebarGroup[] = [
  {
    label: "Overview",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: "LayoutDashboard" },
      { label: "Analytics", href: "/dashboard/analytics", icon: "BarChart3", badge: "Soon" },
    ],
  },
  {
    label: "Clinic",
    items: [
      { label: "Reception Console", href: "/dashboard/reception", icon: "MonitorSmartphone" },
      { label: "Appointments", href: "/dashboard/appointments", icon: "Calendar" },
      { label: "Patients", href: "/dashboard/emr", icon: "Users" },
      { label: "Doctors", href: "/dashboard/doctors", icon: "Stethoscope" },
      { label: "Services", href: "/dashboard/services", icon: "Heart" },
    ],
  },
  {
    label: "AI Modules",
    items: [
      { label: "Appointment AI", href: "/dashboard/ai/appointments", icon: "Bot", badge: "Soon" },
      { label: "Patient AI", href: "/dashboard/patient-ai", icon: "Brain" },
      { label: "Billing AI", href: "/dashboard/ai/billing", icon: "CreditCard", badge: "Soon" },
      { label: "Doctor AI Scribe", href: "/dashboard/doctor-ai", icon: "Mic" },
    ],
  },
  {
    label: "Finance",
    items: [
      { label: "Billing", href: "/dashboard/billing", icon: "Receipt" },
      { label: "Reports", href: "/dashboard/reports", icon: "TrendingUp" },
    ],
  },
  {
    label: "Settings",
    items: [
      { label: "Clinic Settings", href: "/dashboard/settings", icon: "Settings" },
      { label: "Team", href: "/dashboard/team", icon: "UserCog" },
      { label: "Notifications", href: "/dashboard/notifications", icon: "Bell" },
    ],
  },
];

// ================================================
// Role-based dashboard routes
// ================================================
export const DASHBOARD_ROLES = {
  patient: { label: "Patient Portal", href: "/dashboard/patient", icon: "User" },
  doctor: { label: "Doctor Portal", href: "/dashboard/doctor", icon: "Stethoscope" },
  reception: { label: "Reception", href: "/dashboard/reception", icon: "MonitorSmartphone" },
  admin: { label: "Admin", href: "/dashboard/admin", icon: "ShieldCheck" },
} as const;

// ================================================
// Pricing Plans
// ================================================
export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "starter",
    name: "Starter",
    description: "Perfect for small clinics getting started with digital management.",
    priceMonthly: 2999,
    priceAnnually: 27990,
    features: [
      { text: "Up to 2 doctors", included: true },
      { text: "500 patients", included: true },
      { text: "Appointment management", included: true },
      { text: "Basic reports", included: true },
      { text: "Email support", included: true },
      { text: "AI modules", included: false },
      { text: "Multi-clinic support", included: false },
      { text: "Voice recording", included: false },
    ],
    cta: "Get Started",
    ctaVariant: "outline",
  },
  {
    id: "professional",
    name: "Professional",
    description: "For growing clinics that need advanced features and AI assistance.",
    priceMonthly: 7999,
    priceAnnually: 74390,
    isPopular: true,
    badge: "Most Popular",
    features: [
      { text: "Up to 10 doctors", included: true },
      { text: "Unlimited patients", included: true },
      { text: "Appointment management", included: true },
      { text: "Advanced analytics", included: true },
      { text: "Priority support", included: true },
      { text: "AI modules (3)", included: true },
      { text: "Multi-clinic support", included: false },
      { text: "Voice recording", included: false },
    ],
    cta: "Start Free Trial",
    ctaVariant: "default",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "For large clinics and hospital networks requiring full AI integration.",
    priceMonthly: 19999,
    priceAnnually: 191990,
    features: [
      { text: "Unlimited doctors", included: true },
      { text: "Unlimited patients", included: true },
      { text: "Appointment management", included: true },
      { text: "Custom analytics", included: true },
      { text: "Dedicated support", included: true },
      { text: "All AI modules", included: true },
      { text: "Multi-clinic support", included: true },
      { text: "Voice recording & EMR", included: true },
    ],
    cta: "Contact Sales",
    ctaVariant: "outline",
  },
];

// ================================================
// Services
// ================================================
export const DENTAL_SERVICES: DentalService[] = [
  {
    id: "checkup",
    name: "Dental Checkup",
    category: "Preventive",
    description: "Comprehensive oral health evaluation including X-rays and cleaning.",
    icon: "Search",
    duration: 60,
    priceFrom: 800,
    priceTo: 1500,
    isPopular: true,
  },
  {
    id: "whitening",
    name: "Teeth Whitening",
    category: "Cosmetic",
    description: "Professional-grade whitening treatments for a brighter smile.",
    icon: "Sparkles",
    duration: 90,
    priceFrom: 3000,
    priceTo: 8000,
    isPopular: true,
  },
  {
    id: "braces",
    name: "Braces & Aligners",
    category: "Orthodontics",
    description: "Metal, ceramic, and clear aligner solutions for all ages.",
    icon: "Smile",
    duration: 45,
    priceFrom: 25000,
    priceTo: 80000,
  },
  {
    id: "implants",
    name: "Dental Implants",
    category: "Restorative",
    description: "Permanent, natural-looking tooth replacement with titanium implants.",
    icon: "ShieldCheck",
    duration: 120,
    priceFrom: 30000,
    priceTo: 60000,
  },
  {
    id: "root-canal",
    name: "Root Canal",
    category: "Endodontics",
    description: "Pain-free root canal treatment to save infected or damaged teeth.",
    icon: "Activity",
    duration: 90,
    priceFrom: 3000,
    priceTo: 8000,
  },
  {
    id: "pediatric",
    name: "Pediatric Dentistry",
    category: "Preventive",
    description: "Gentle, child-friendly dental care in a comfortable environment.",
    icon: "Heart",
    duration: 45,
    priceFrom: 500,
    priceTo: 1500,
  },
];

// ================================================
// Social Links
// ================================================
export const SOCIAL_LINKS = [
  { label: "Twitter", href: "https://twitter.com", icon: "Twitter" },
  { label: "LinkedIn", href: "https://linkedin.com", icon: "Linkedin" },
  { label: "Instagram", href: "https://instagram.com", icon: "Instagram" },
  { label: "YouTube", href: "https://youtube.com", icon: "Youtube" },
] as const;

// ================================================
// Footer Links
// ================================================
export const FOOTER_LINKS = {
  product: [
    { label: "Features", href: "/services" },
    { label: "Pricing", href: "/pricing" },
    { label: "Changelog", href: "/changelog" },
    { label: "Roadmap", href: "/roadmap" },
  ],
  company: [
    { label: "About", href: "/about" },
    { label: "Doctors", href: "/doctors" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
    { label: "Compliance", href: "/compliance" },
  ],
} as const;

// ================================================
// Breakpoints
// ================================================
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

// ================================================
// Animation variants (Framer Motion)
// ================================================
export const FADE_UP = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export const FADE_IN = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

export const SLIDE_IN_LEFT = {
  hidden: { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0 },
};

export const STAGGER_CHILDREN = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

export const SPRING_TRANSITION = {
  type: "spring" as const,
  stiffness: 400,
  damping: 30,
};

export const SMOOTH_TRANSITION = {
  duration: 0.4,
  ease: "easeOut" as const,
};
