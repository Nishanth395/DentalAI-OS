"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, FolderOpen, Heart, ShieldCheck, ArrowRight, User } from "lucide-react";
import { useEmr } from "@/contexts/EmrContext";
import { PageHeader } from "@/components/shared/PageHeader";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function EMRDashboardPage() {
  const router = useRouter();
  const { recordsList, loadPatientRecord } = useEmr();
  const [search, setSearch] = React.useState("");

  const handleSelectPatient = (id: string) => {
    loadPatientRecord(id);
    router.push("/dashboard/emr/patient");
  };

  const filtered = recordsList.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-8 text-left">
      {/* Header */}
      <PageHeader
        title="Electronic Medical Records"
        subtitle="Clinical archive index — search checked-in patient profiles and health alerts."
        breadcrumbs={[
          { label: "Clinic", href: "/dashboard/emr" },
          { label: "EHR Archive" }
        ]}
      />

      {/* Search Input bar */}
      <div className="max-w-md w-full shrink-0">
        <Input
          placeholder="Search patient name or ID..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          leftIcon={<Search className="h-4.5 w-4.5" />}
        />
      </div>

      {/* Patient grid list */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-muted-foreground/60 uppercase tracking-widest leading-none">
          Medical Catalog Profiles
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.length === 0 ? (
            <div className="col-span-2 rounded-3xl border border-dashed border-border p-12 text-center text-xs text-muted-foreground">
              No matching records found in the clinic EMR system.
            </div>
          ) : (
            filtered.map((p) => (
              <div
                key={p.id}
                className="rounded-3xl border border-border bg-card p-6 shadow-sm hover:border-primary/20 transition-all flex flex-col justify-between min-h-[170px]"
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 shrink-0 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                      {p.photo || "PT"}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-foreground">{p.name}</h4>
                      <p className="text-xs text-muted-foreground">{p.age} y/o • {p.gender}</p>
                    </div>
                  </div>

                  <span className="text-[9px] font-black uppercase bg-primary/10 text-primary px-2.5 py-0.5 rounded border border-primary/15">
                    {p.id}
                  </span>
                </div>

                <div className="border-t border-border/60 pt-4 mt-4 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-muted-foreground/60 flex items-center gap-1">
                    <ShieldCheck className="h-4 w-4 text-emerald-500" /> Active EMR File
                  </span>

                  <Button
                    variant="gradient"
                    size="sm"
                    onClick={() => handleSelectPatient(p.id)}
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    Open Record
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
