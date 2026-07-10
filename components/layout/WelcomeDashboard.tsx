"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  Users,
  Calendar,
  CreditCard,
  TrendingUp,
  Clock,
  Activity,
  CheckCircle2,
  AlertCircle,
  Stethoscope,
  Bot,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  ChevronRight,
  Zap,
  Heart,
  Star,
  RefreshCw,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Animation variants ───────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.45, ease: "easeOut" as const },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

// ─── Types ─────────────────────────────────────────────────────────────────────
interface StatCard {
  label: string;
  value: string | number;
  unit?: string;
  change: number;
  trend: "up" | "down";
  description: string;
  icon: React.ElementType;
  color: string;
  bgColor: string;
  iconBg: string;
}

interface AppointmentItem {
  id: string;
  patient: string;
  initials: string;
  service: string;
  time: string;
  doctor: string;
  status: "confirmed" | "in-progress" | "pending" | "completed";
}

interface ActivityItem {
  id: string;
  type: "appointment" | "payment" | "patient" | "ai" | "alert";
  text: string;
  time: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const STATS: StatCard[] = [
  {
    label: "Appointments Today",
    value: 24,
    change: 12,
    trend: "up",
    description: "vs yesterday",
    icon: Calendar,
    color: "text-blue-600 dark:text-blue-400",
    bgColor: "bg-blue-50 dark:bg-blue-500/10",
    iconBg: "bg-blue-500",
  },
  {
    label: "Total Patients",
    value: "1,284",
    change: 8,
    trend: "up",
    description: "new this month",
    icon: Users,
    color: "text-violet-600 dark:text-violet-400",
    bgColor: "bg-violet-50 dark:bg-violet-500/10",
    iconBg: "bg-violet-500",
  },
  {
    label: "Revenue (MTD)",
    value: "₹3.2L",
    change: 15,
    trend: "up",
    description: "vs last month",
    icon: CreditCard,
    color: "text-teal-600 dark:text-teal-400",
    bgColor: "bg-teal-50 dark:bg-teal-500/10",
    iconBg: "bg-teal-500",
  },
  {
    label: "Avg. Wait Time",
    value: 12,
    unit: "min",
    change: 3,
    trend: "down",
    description: "improvement",
    icon: Clock,
    color: "text-amber-600 dark:text-amber-400",
    bgColor: "bg-amber-50 dark:bg-amber-500/10",
    iconBg: "bg-amber-500",
  },
];

const APPOINTMENTS: AppointmentItem[] = [
  { id: "a1", patient: "Priya Sharma", initials: "PS", service: "Dental Checkup", time: "10:00 AM", doctor: "Dr. Ananya", status: "in-progress" },
  { id: "a2", patient: "Rahul Mehta", initials: "RM", service: "Root Canal", time: "11:30 AM", doctor: "Dr. Suresh", status: "confirmed" },
  { id: "a3", patient: "Kavitha Reddy", initials: "KR", service: "Teeth Whitening", time: "2:00 PM", doctor: "Dr. Ananya", status: "confirmed" },
  { id: "a4", patient: "Arjun Nair", initials: "AN", service: "Braces Fitting", time: "3:30 PM", doctor: "Dr. Preethi", status: "pending" },
  { id: "a5", patient: "Sita Patel", initials: "SP", service: "X-Ray & Consultation", time: "4:45 PM", doctor: "Dr. Suresh", status: "confirmed" },
];

const ACTIVITY: ActivityItem[] = [
  { id: "1", type: "payment", text: "₹3,500 received from Rahul Mehta for Root Canal", time: "Just now", icon: CreditCard, iconColor: "text-emerald-600 dark:text-emerald-400", iconBg: "bg-emerald-50 dark:bg-emerald-500/10" },
  { id: "2", type: "appointment", text: "New appointment booked by Priya Sharma for tomorrow", time: "5m ago", icon: Calendar, iconColor: "text-blue-600 dark:text-blue-400", iconBg: "bg-blue-50 dark:bg-blue-500/10" },
  { id: "3", type: "ai", text: "AI Scribe generated clinical notes for Dr. Ananya", time: "12m ago", icon: Bot, iconColor: "text-violet-600 dark:text-violet-400", iconBg: "bg-violet-50 dark:bg-violet-500/10" },
  { id: "4", type: "patient", text: "Kavitha Reddy completed her intake form online", time: "28m ago", icon: Users, iconColor: "text-teal-600 dark:text-teal-400", iconBg: "bg-teal-50 dark:bg-teal-500/10" },
  { id: "5", type: "alert", text: "Low inventory alert: Composite resin below threshold", time: "1h ago", icon: AlertCircle, iconColor: "text-amber-600 dark:text-amber-400", iconBg: "bg-amber-50 dark:bg-amber-500/10" },
];

const DOCTORS = [
  { name: "Dr. Ananya Sharma", specialty: "Orthodontics", appointments: 8, rating: 4.9, initials: "AS", color: "from-teal-400 to-teal-600" },
  { name: "Dr. Suresh Kumar", specialty: "Endodontics", appointments: 6, rating: 4.8, initials: "SK", color: "from-blue-400 to-blue-600" },
  { name: "Dr. Preethi Iyer", specialty: "Periodontics", appointments: 5, rating: 4.7, initials: "PI", color: "from-violet-400 to-violet-600" },
];

const statusConfig = {
  "in-progress": { label: "In Progress", color: "text-teal-700 dark:text-teal-300 bg-teal-50 dark:bg-teal-500/10 border-teal-200 dark:border-teal-500/20" },
  confirmed: { label: "Confirmed", color: "text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-500/10 border-blue-200 dark:border-blue-500/20" },
  pending: { label: "Pending", color: "text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-500/10 border-amber-200 dark:border-amber-500/20" },
  completed: { label: "Completed", color: "text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-white/[0.05] border-slate-200 dark:border-white/10" },
};

// ─── Stat Card ─────────────────────────────────────────────────────────────────
function StatCard({ stat, index }: { stat: StatCard; index: number }) {
  return (
    <motion.div
      variants={fadeUp}
      custom={index}
      className={cn(
        "relative group rounded-2xl border border-slate-200/80 dark:border-white/[0.07]",
        "bg-white dark:bg-white/[0.03] p-5",
        "transition-all duration-300 hover:shadow-lg hover:shadow-black/[0.06] dark:hover:shadow-black/20 hover:-translate-y-0.5",
        "cursor-default"
      )}
    >
      {/* Subtle gradient overlay on hover */}
      <div className={cn("absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300", stat.bgColor, "mix-blend-multiply dark:mix-blend-screen")} />

      <div className="relative flex items-start justify-between gap-3">
        {/* Icon */}
        <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl shrink-0", stat.iconBg, "shadow-md")}>
          <stat.icon className="h-5 w-5 text-white" aria-hidden="true" />
        </div>

        {/* Trend */}
        <div className={cn(
          "flex items-center gap-1 text-xs font-semibold rounded-full px-2 py-0.5",
          stat.trend === "up"
            ? "text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10"
            : "text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-500/10"
        )}>
          {stat.trend === "up" ? (
            <ArrowUpRight className="h-3 w-3" />
          ) : (
            <ArrowDownRight className="h-3 w-3" />
          )}
          {stat.change}%
        </div>
      </div>

      <div className="relative mt-4">
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums tracking-tight">
            {stat.value}
          </span>
          {stat.unit && (
            <span className="text-sm font-medium text-slate-400 dark:text-slate-500">{stat.unit}</span>
          )}
        </div>
        <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">{stat.label}</p>
        <p className="mt-0.5 text-xs text-slate-400 dark:text-slate-500">{stat.description}</p>
      </div>
    </motion.div>
  );
}

// ─── Welcome Banner ────────────────────────────────────────────────────────────
function WelcomeBanner() {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  return (
    <motion.div
      variants={fadeUp}
      custom={0}
      className={cn(
        "relative rounded-2xl overflow-hidden border border-teal-200/60 dark:border-teal-500/20",
        "bg-gradient-to-br from-teal-500 via-teal-600 to-teal-700"
      )}
    >
      {/* Decorative orbs */}
      <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-white/10 blur-2xl translate-x-16 -translate-y-16" />
      <div className="absolute bottom-0 left-1/3 h-32 w-32 rounded-full bg-teal-300/20 blur-2xl" />
      <div className="absolute top-1/2 left-1/2 h-40 w-40 rounded-full bg-teal-400/10 blur-3xl" />

      <div className="relative px-6 py-6 md:px-8 md:py-7">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-teal-200 text-sm font-medium">✦ DentalAI OS</span>
            </div>
            <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">
              {greeting}, Dr. Ananya 👋
            </h1>
            <p className="text-teal-100/80 text-sm mt-1.5 max-w-md">
              You have <span className="font-semibold text-white">8 appointments</span> today and{" "}
              <span className="font-semibold text-white">3 pending</span> billing reviews. Have a great day!
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-2 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-2.5">
              <Activity className="h-4 w-4 text-teal-100" />
              <div>
                <p className="text-[10px] text-teal-200 font-medium uppercase tracking-wider">Clinic Status</p>
                <p className="text-sm font-bold text-white">Operational</p>
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-white/15 backdrop-blur-sm border border-white/20 px-4 py-2.5">
              <Zap className="h-4 w-4 text-teal-100" />
              <div>
                <p className="text-[10px] text-teal-200 font-medium uppercase tracking-wider">AI Mode</p>
                <p className="text-sm font-bold text-white">Active</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Appointment Table ─────────────────────────────────────────────────────────
function AppointmentTable() {
  return (
    <motion.div
      variants={fadeUp}
      custom={6}
      className={cn(
        "rounded-2xl border border-slate-200/80 dark:border-white/[0.07]",
        "bg-white dark:bg-white/[0.03] overflow-hidden"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-white/[0.06]">
        <div>
          <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Today's Appointments</h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Thursday, 10 July 2026</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-500/10 px-2.5 py-1 rounded-full">
            {APPOINTMENTS.length} today
          </span>
          <button className="p-1.5 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/[0.05] transition-colors">
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-100 dark:border-white/[0.04]">
              <th className="px-5 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-600">Patient</th>
              <th className="px-5 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-600 hidden sm:table-cell">Service</th>
              <th className="px-5 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-600">Time</th>
              <th className="px-5 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-600 hidden md:table-cell">Doctor</th>
              <th className="px-5 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-600">Status</th>
              <th className="px-5 py-2.5 text-right text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-600"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-white/[0.04]">
            {APPOINTMENTS.map((appt, i) => (
              <motion.tr
                key={appt.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.06, duration: 0.3 }}
                className="group hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors duration-150"
              >
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 dark:from-white/10 dark:to-white/5 text-xs font-bold text-slate-600 dark:text-slate-300">
                      {appt.initials}
                    </div>
                    <span className="text-sm font-medium text-slate-800 dark:text-slate-100 truncate max-w-[140px]">{appt.patient}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5 hidden sm:table-cell">
                  <span className="text-sm text-slate-500 dark:text-slate-400">{appt.service}</span>
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    {appt.time}
                  </div>
                </td>
                <td className="px-5 py-3.5 hidden md:table-cell">
                  <span className="text-sm text-slate-500 dark:text-slate-400">{appt.doctor}</span>
                </td>
                <td className="px-5 py-3.5">
                  <span
                    className={cn(
                      "inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full border",
                      statusConfig[appt.status].color
                    )}
                  >
                    {appt.status === "in-progress" && (
                      <span className="h-1.5 w-1.5 rounded-full bg-current animate-pulse" />
                    )}
                    {statusConfig[appt.status].label}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-right">
                  <button className="opacity-0 group-hover:opacity-100 flex items-center gap-1 ml-auto text-xs text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-all duration-200">
                    View <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-slate-100 dark:border-white/[0.06]">
        <button className="text-xs font-medium text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 transition-colors flex items-center gap-1">
          View all appointments <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </motion.div>
  );
}

// ─── Activity Feed ─────────────────────────────────────────────────────────────
function ActivityFeed() {
  return (
    <motion.div
      variants={fadeUp}
      custom={7}
      className={cn(
        "rounded-2xl border border-slate-200/80 dark:border-white/[0.07]",
        "bg-white dark:bg-white/[0.03]"
      )}
    >
      <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-white/[0.06]">
        <div>
          <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Live Activity</h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Real-time clinic events</p>
        </div>
        <button className="p-1.5 rounded-lg text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 hover:bg-slate-100 dark:hover:bg-white/[0.05] transition-colors">
          <RefreshCw className="h-4 w-4" />
        </button>
      </div>

      <div className="divide-y divide-slate-100 dark:divide-white/[0.04]">
        {ACTIVITY.map((item, i) => (
          <motion.div
            key={item.id}
            className="flex items-start gap-3 px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors"
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.06, duration: 0.3 }}
          >
            <div className={cn("flex h-8 w-8 shrink-0 items-center justify-center rounded-xl", item.iconBg)}>
              <item.icon className={cn("h-4 w-4", item.iconColor)} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-slate-700 dark:text-slate-300 leading-snug">{item.text}</p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{item.time}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="px-5 py-3 border-t border-slate-100 dark:border-white/[0.06]">
        <button className="text-xs font-medium text-teal-600 dark:text-teal-400 hover:text-teal-700 dark:hover:text-teal-300 transition-colors flex items-center gap-1">
          View full activity log <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </motion.div>
  );
}

// ─── Doctors on Duty ──────────────────────────────────────────────────────────
function DoctorsOnDuty() {
  return (
    <motion.div
      variants={fadeUp}
      custom={8}
      className={cn(
        "rounded-2xl border border-slate-200/80 dark:border-white/[0.07]",
        "bg-white dark:bg-white/[0.03]"
      )}
    >
      <div className="px-5 py-4 border-b border-slate-100 dark:border-white/[0.06]">
        <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100">Doctors on Duty</h2>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Active today</p>
      </div>

      <div className="divide-y divide-slate-100 dark:divide-white/[0.04]">
        {DOCTORS.map((doctor, i) => (
          <motion.div
            key={doctor.name}
            className="flex items-center gap-3 px-5 py-3.5 hover:bg-slate-50 dark:hover:bg-white/[0.02] transition-colors"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 + i * 0.07, duration: 0.3 }}
          >
            <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white text-xs font-bold shadow-sm", doctor.color)}>
              {doctor.initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">{doctor.name}</p>
              <p className="text-xs text-slate-400 dark:text-slate-500">{doctor.specialty}</p>
            </div>
            <div className="text-right shrink-0">
              <div className="flex items-center gap-1 text-amber-500">
                <Star className="h-3 w-3 fill-current" />
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{doctor.rating}</span>
              </div>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">{doctor.appointments} appts</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// ─── AI Insight Card ──────────────────────────────────────────────────────────
function AIInsightCard() {
  return (
    <motion.div
      variants={fadeUp}
      custom={9}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-violet-200/60 dark:border-violet-500/20",
        "bg-gradient-to-br from-violet-50 to-violet-100/50 dark:from-violet-500/10 dark:to-violet-600/5 p-5"
      )}
    >
      <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-violet-400/10 blur-2xl" />
      <div className="relative">
        <div className="flex items-center gap-2 mb-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-violet-500 shadow-md shadow-violet-500/30">
            <Bot className="h-4 w-4 text-white" />
          </div>
          <div>
            <p className="text-xs font-bold text-violet-800 dark:text-violet-300 uppercase tracking-wider">AI Insight</p>
          </div>
          <span className="ml-auto text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-violet-500 text-white">Live</span>
        </div>
        <p className="text-sm font-medium text-violet-900 dark:text-violet-100 leading-relaxed">
          Based on today's pattern, <span className="font-bold">peak hours are 10 AM – 12 PM</span>. Consider scheduling a break at 1 PM. Revenue is on track to exceed last month by <span className="font-bold">18%</span>.
        </p>
        <button className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-violet-700 dark:text-violet-300 hover:text-violet-900 dark:hover:text-violet-100 transition-colors">
          <Zap className="h-3.5 w-3.5" />
          Ask AI Assistant for more insights
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </motion.div>
  );
}

// ─── Quick Actions ─────────────────────────────────────────────────────────────
function QuickActions() {
  const actions = [
    { label: "New Appointment", icon: Calendar, color: "text-blue-600 dark:text-blue-400", bg: "bg-blue-50 dark:bg-blue-500/10" },
    { label: "Add Patient", icon: Users, color: "text-teal-600 dark:text-teal-400", bg: "bg-teal-50 dark:bg-teal-500/10" },
    { label: "Create Invoice", icon: CreditCard, color: "text-violet-600 dark:text-violet-400", bg: "bg-violet-50 dark:bg-violet-500/10" },
    { label: "View Reports", icon: TrendingUp, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-50 dark:bg-amber-500/10" },
    { label: "Start Consultation", icon: Stethoscope, color: "text-emerald-600 dark:text-emerald-400", bg: "bg-emerald-50 dark:bg-emerald-500/10" },
    { label: "Ask AI Assistant", icon: Bot, color: "text-pink-600 dark:text-pink-400", bg: "bg-pink-50 dark:bg-pink-500/10" },
  ];

  return (
    <motion.div
      variants={fadeUp}
      custom={5}
      className={cn(
        "rounded-2xl border border-slate-200/80 dark:border-white/[0.07]",
        "bg-white dark:bg-white/[0.03] p-5"
      )}
    >
      <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100 mb-4">Quick Actions</h2>
      <div className="grid grid-cols-3 gap-3">
        {actions.map((action, i) => (
          <motion.button
            key={action.label}
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 + i * 0.05, duration: 0.3 }}
            className={cn(
              "flex flex-col items-center gap-2 rounded-xl p-3",
              "border border-slate-200/80 dark:border-white/[0.07]",
              "hover:border-slate-300 dark:hover:border-white/15",
              "transition-all duration-200 group cursor-pointer",
              "hover:shadow-md hover:shadow-black/[0.05]"
            )}
          >
            <div className={cn("flex h-9 w-9 items-center justify-center rounded-xl", action.bg, "transition-transform group-hover:scale-110 duration-200")}>
              <action.icon className={cn("h-4.5 w-4.5", action.color)} />
            </div>
            <span className="text-[11px] font-medium text-slate-600 dark:text-slate-400 text-center leading-tight">{action.label}</span>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function WelcomeDashboard() {
  return (
    <div className="p-4 md:p-6 lg:p-8 max-w-[1600px] mx-auto">
      <motion.div
        variants={stagger}
        initial="hidden"
        animate="visible"
        className="space-y-5"
      >
        {/* Welcome banner */}
        <WelcomeBanner />

        {/* Stat cards row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i + 1} />
          ))}
        </div>

        {/* Quick actions */}
        <QuickActions />

        {/* Appointments + Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2">
            <AppointmentTable />
          </div>
          <div className="flex flex-col gap-5">
            <AIInsightCard />
            <DoctorsOnDuty />
            <ActivityFeed />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
