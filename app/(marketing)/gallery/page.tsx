import type { Metadata } from "next";
import { SectionContainer } from "@/components/shared/SectionContainer";
import { PageHeader } from "@/components/shared/PageHeader";
import { AnimatedBackground } from "@/components/shared/AnimatedBackground";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Take a virtual tour of our state-of-the-art dental facilities and modern treatment rooms.",
};

export default function GalleryPage() {
  return (
    <AnimatedBackground variant="dots" className="min-h-screen">
      <SectionContainer>
        <PageHeader
          title="Our Clinic Gallery"
          subtitle="A look inside our modern, welcoming dental facilities designed for your comfort."
          breadcrumbs={[{ label: "Gallery" }]}
        />
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 9 }).map((_, i) => (
            <div
              key={i}
              className="aspect-video rounded-2xl bg-muted border border-dashed border-border flex items-center justify-center"
              aria-label={`Gallery image ${i + 1} placeholder`}
            >
              <span className="text-muted-foreground/40 text-sm">Image {i + 1}</span>
            </div>
          ))}
        </div>
      </SectionContainer>
    </AnimatedBackground>
  );
}
