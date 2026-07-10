"use client";

import * as React from "react";
import Link from "next/link";
import { Search, Filter, Plus, Calendar, RotateCcw } from "lucide-react";
import { useAppointments } from "@/contexts/AppointmentContext";
import { PageHeader } from "@/components/shared/PageHeader";
import { AppointmentCard } from "@/components/appointments/AppointmentCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function AppointmentListPage() {
  const { appointments, updateAppointmentStatus } = useAppointments();
  
  // Search & Filter State
  const [search, setSearch] = React.useState("");
  const [selectedDoctor, setSelectedDoctor] = React.useState("");
  const [selectedService, setSelectedService] = React.useState("");
  const [selectedStatus, setSelectedStatus] = React.useState("");

  const handleStatusChange = async (id: string, newStatus: any) => {
    await updateAppointmentStatus(id, newStatus);
  };

  const handleResetFilters = () => {
    setSearch("");
    setSelectedDoctor("");
    setSelectedService("");
    setSelectedStatus("");
  };

  // Filter logic
  const filtered = appointments.filter((appt) => {
    const matchesSearch = appt.patientName.toLowerCase().includes(search.toLowerCase());
    
    const matchesDoctor = selectedDoctor === "" || appt.doctorId === selectedDoctor;
    
    const matchesService = selectedService === "" || appt.service === selectedService;
    
    const matchesStatus = selectedStatus === "" || appt.status === selectedStatus;

    return matchesSearch && matchesDoctor && matchesService && matchesStatus;
  });

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <PageHeader
          title="Appointments Catalog"
          subtitle="Query appointments logs using advanced filters."
          breadcrumbs={[
            { label: "Clinic", href: "/dashboard/appointments" },
            { label: "Appointments", href: "/dashboard/appointments" },
            { label: "Catalog" }
          ]}
        />
        <Button variant="gradient" size="sm" asChild leftIcon={<Plus className="h-4 w-4" />}>
          <Link href="/dashboard/book-appointment">Book New Slot</Link>
        </Button>
      </div>

      {/* Filters section */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
        {/* Search */}
        <div className="md:col-span-4">
          <Input
            label="Search Patient"
            placeholder="Search patient name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            leftIcon={<Search className="h-4 w-4" />}
          />
        </div>

        {/* Doctor select */}
        <div className="md:col-span-2 flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-foreground">Doctor</label>
          <select
            value={selectedDoctor}
            onChange={(e) => setSelectedDoctor(e.target.value)}
            className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="">All Doctors</option>
            <option value="d1">Dr. Ananya Sharma</option>
            <option value="d2">Dr. Suresh Kumar</option>
            <option value="d3">Dr. Priya Nair</option>
          </select>
        </div>

        {/* Service select */}
        <div className="md:col-span-2 flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-foreground">Treatment</label>
          <select
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="">All Treatments</option>
            <option value="Clear Aligners">Clear Aligners</option>
            <option value="Smile Makeover">Smile Makeover</option>
            <option value="Dental Implants">Dental Implants</option>
            <option value="Dental Checkup">Dental Checkup</option>
            <option value="Teeth Whitening">Teeth Whitening</option>
          </select>
        </div>

        {/* Status select */}
        <div className="md:col-span-2 flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-foreground">Status</label>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-1 text-sm shadow-sm focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="">All Statuses</option>
            <option value="requested">Requested</option>
            <option value="confirmed">Confirmed</option>
            <option value="checked-in">Checked-In</option>
            <option value="waiting">Waiting Room</option>
            <option value="consultation-started">In Consultation</option>
            <option value="treatment-completed">Treatment Completed</option>
            <option value="billing-pending">Billing Pending</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
            <option value="emergency">Emergency</option>
          </select>
        </div>

        {/* Clear Filters */}
        <div className="md:col-span-2">
          <Button
            variant="outline"
            className="w-full gap-1.5 border-dashed"
            onClick={handleResetFilters}
            leftIcon={<RotateCcw className="h-4 w-4" />}
          >
            Reset
          </Button>
        </div>
      </div>

      {/* Grid of filtered cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {filtered.length === 0 ? (
          <div className="col-span-full rounded-2xl border border-dashed border-border p-12 text-center text-xs text-muted-foreground flex flex-col items-center justify-center min-h-[300px]">
            <Calendar className="h-10 w-10 text-muted-foreground/40 mb-3" />
            No appointments found matching current queries.
          </div>
        ) : (
          filtered.map((appt) => (
            <AppointmentCard
              key={appt.id}
              appointment={appt}
              onStatusChange={handleStatusChange}
            />
          ))
        )}
      </div>
    </div>
  );
}
