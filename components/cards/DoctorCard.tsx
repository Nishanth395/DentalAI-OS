"use client";

import { motion } from "framer-motion";
import { Star, Calendar } from "lucide-react";
import { cn, getInitials } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FADE_UP, SMOOTH_TRANSITION } from "@/lib/constants";
import type { Doctor } from "@/types";

interface DoctorCardProps {
  doctor: Doctor;
  onBook?: (doctorId: string) => void;
  animated?: boolean;
  delay?: number;
  className?: string;
  variant?: "default" | "compact";
}

export function DoctorCard({
  doctor,
  onBook,
  animated = false,
  delay = 0,
  className,
  variant = "default",
}: DoctorCardProps) {
  const content = (
    <div className="flex flex-col items-center text-center">
      {/* Avatar */}
      <div className="relative mb-4">
        <div
          className={cn(
            "flex items-center justify-center rounded-2xl font-bold text-white",
            "bg-gradient-primary shadow-glow-primary",
            variant === "compact" ? "h-14 w-14 text-base" : "h-20 w-20 text-xl"
          )}
          aria-label={`${doctor.name} avatar`}
        >
          {doctor.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={doctor.avatar}
              alt={doctor.name}
              className="h-full w-full rounded-2xl object-cover"
            />
          ) : (
            getInitials(doctor.name)
          )}
        </div>
        {/* Online indicator */}
        <span
          className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full bg-green-500 border-2 border-card"
          aria-label="Available"
        />
      </div>

      {/* Name */}
      <h3
        className={cn(
          "font-bold text-foreground mb-0.5",
          variant === "compact" ? "text-base" : "text-lg"
        )}
      >
        {doctor.name}
      </h3>

      {/* Specialty */}
      <Badge variant="secondary" className="mb-3 text-xs">
        {doctor.specialty}
      </Badge>

      {variant === "default" && (
        <>
          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex items-center gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "h-3.5 w-3.5",
                    i < Math.floor(doctor.rating)
                      ? "text-amber-400 fill-amber-400"
                      : "text-border fill-transparent"
                  )}
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="text-sm font-medium text-foreground">
              {doctor.rating}
            </span>
            <span className="text-xs text-muted-foreground">
              ({doctor.reviewCount})
            </span>
          </div>

          {/* Experience */}
          <p className="text-xs text-muted-foreground mb-4">
            {doctor.yearsOfExperience}+ years experience
          </p>

          {/* Qualifications */}
          <div className="flex flex-wrap justify-center gap-1.5 mb-5">
            {doctor.qualifications.slice(0, 2).map((q) => (
              <span
                key={q}
                className="text-[10px] font-medium text-muted-foreground bg-muted px-2 py-0.5 rounded-full"
              >
                {q}
              </span>
            ))}
          </div>

          {/* Book button */}
          {onBook && (
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              leftIcon={<Calendar className="h-3.5 w-3.5" />}
              onClick={() => onBook(doctor.id)}
            >
              Book Appointment
            </Button>
          )}
        </>
      )}
    </div>
  );

  const cardClasses = cn(
    "rounded-2xl border border-border bg-card shadow-card p-6",
    "transition-all duration-300 ease-smooth",
    "hover:shadow-card-hover hover:-translate-y-1",
    className
  );

  if (animated) {
    return (
      <motion.div
        className={cardClasses}
        variants={FADE_UP}
        initial="hidden"
        animate="visible"
        transition={{ ...SMOOTH_TRANSITION, delay }}
      >
        {content}
      </motion.div>
    );
  }

  return <div className={cardClasses}>{content}</div>;
}
