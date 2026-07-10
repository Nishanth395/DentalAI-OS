// ================================================
// DentalAI OS — Type Definitions
// ================================================

// ---- Navigation ----
export interface NavItem {
  label: string;
  href: string;
  icon?: string;
  badge?: string | number;
  children?: NavItem[];
  isExternal?: boolean;
  description?: string;
}

export interface SidebarGroup {
  label: string;
  items: SidebarItem[];
}

export interface SidebarItem {
  label: string;
  href: string;
  icon: string;
  badge?: string | number;
  isActive?: boolean;
  isDisabled?: boolean;
  children?: SidebarItem[];
}

export type UserRole = "admin" | "doctor" | "receptionist" | "patient" | "Admin" | "Doctor" | "Receptionist" | "Patient";
export type Role = UserRole;

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string | null;
  role: UserRole;
  clinicId?: string;
  createdAt?: string;
  isEmailVerified?: boolean;
  isPhoneVerified?: boolean;
  isOnboarded?: boolean;
}

// ---- Doctor ----
export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  avatar?: string;
  rating: number;
  reviewCount: number;
  yearsOfExperience: number;
  qualifications: string[];
  availableDays: string[];
  bio?: string;
}

// ---- Appointment ----
export type AppointmentStatus =
  | "requested"
  | "confirmed"
  | "checked-in"
  | "consultation-started"
  | "treatment-completed"
  | "billing-pending"
  | "completed"
  | "cancelled"
  | "rescheduled"
  | "emergency"
  | "waiting";

export interface AppointmentHistoryItem {
  status: AppointmentStatus;
  timestamp: string;
  note?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  service: string;
  date: string;
  time: string;
  duration: number;
  status: AppointmentStatus;
  notes?: string;
  checkInTime?: string;
  chairId?: string;
  allergies?: string[];
  history?: AppointmentHistoryItem[];
}

// ---- Patient ----
export interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  dob: string;
  avatar?: string;
  lastVisit?: string;
  nextAppointment?: string;
  totalVisits: number;
  balance?: number;
}

// ---- Service ----
export interface DentalService {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: string;
  duration: number;
  priceFrom?: number;
  priceTo?: number;
  isPopular?: boolean;
}

// ---- Pricing ----
export type BillingPeriod = "monthly" | "annually";

export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  priceMonthly: number;
  priceAnnually: number;
  badge?: string;
  isPopular?: boolean;
  features: PricingFeature[];
  cta: string;
  ctaVariant?: "default" | "outline" | "ghost";
}

// ---- Statistics ----
export interface Statistic {
  label: string;
  value: string | number;
  unit?: string;
  trend?: number;
  trendDirection?: "up" | "down" | "neutral";
  icon?: string;
  description?: string;
}

// ---- Notification ----
export type NotificationType = "info" | "success" | "warning" | "error";

export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  actionLabel?: string;
  actionHref?: string;
}

// ---- Gallery ----
export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: string;
  title?: string;
}

// ---- Theme ----
export type Theme = "light" | "dark" | "system";

// ---- Component Props ----
export interface BaseCardProps {
  className?: string;
  animated?: boolean;
  delay?: number;
}

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: React.ReactNode;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

// ---- API Response ----
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
  pagination?: Pagination;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

// ---- Dashboard ----
export type DashboardRole = "patient" | "doctor" | "reception" | "admin";

export interface DashboardConfig {
  role: DashboardRole;
  title: string;
  sidebarGroups: SidebarGroup[];
}
