import type { Metadata } from "next";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { PageHeader } from "@/components/shared/PageHeader";
import { AnimatedBackground } from "@/components/shared/AnimatedBackground";
import { DoctorCard } from "@/components/cards/DoctorCard";
import type { Doctor } from "@/types";

export const metadata: Metadata = {
  title: "Our Doctors",
  description: "Meet our team of highly qualified dental specialists dedicated to your oral health.",
};

// Placeholder doctors
const DOCTORS: Doctor[] = [
  { id: "1", name: "Dr. Ananya Sharma", specialty: "Orthodontist", rating: 4.9, reviewCount: 312, yearsOfExperience: 14, qualifications: ["MDS", "BDS"], availableDays: ["Mon","Wed","Fri"] },
  { id: "2", name: "Dr. Rahul Mehta", specialty: "Oral Surgeon", rating: 4.8, reviewCount: 245, yearsOfExperience: 12, qualifications: ["MDS", "FDSRCS"], availableDays: ["Tue","Thu","Sat"] },
  { id: "3", name: "Dr. Priya Nair", specialty: "Endodontist", rating: 4.9, reviewCount: 198, yearsOfExperience: 10, qualifications: ["MDS", "BDS"], availableDays: ["Mon","Tue","Thu"] },
  { id: "4", name: "Dr. Suresh Kumar", specialty: "Periodontist", rating: 4.7, reviewCount: 167, yearsOfExperience: 16, qualifications: ["MDS", "PGDHA"], availableDays: ["Wed","Fri","Sat"] },
  { id: "5", name: "Dr. Kavitha Reddy", specialty: "Prosthodontist", rating: 4.8, reviewCount: 221, yearsOfExperience: 11, qualifications: ["MDS", "BDS"], availableDays: ["Mon","Thu","Sat"] },
  { id: "6", name: "Dr. Arun Pillai", specialty: "Pediatric Dentist", rating: 4.9, reviewCount: 289, yearsOfExperience: 9, qualifications: ["MDS", "BDS"], availableDays: ["Tue","Wed","Fri"] },
];

export default function DoctorsPage() {
  return (
    <AnimatedBackground variant="mesh" className="min-h-screen">
      <SectionContainer>
        <PageHeader
          title="Meet Our Doctors"
          subtitle="Our team of specialists brings decades of combined experience and a passion for patient care."
          breadcrumbs={[{ label: "Doctors" }]}
        />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DOCTORS.map((doctor, i) => (
            <DoctorCard key={doctor.id} doctor={doctor} animated delay={i * 0.06} />
          ))}
        </div>
      </SectionContainer>
    </AnimatedBackground>
  );
}
