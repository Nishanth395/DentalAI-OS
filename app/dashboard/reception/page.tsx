"use client";

import * as React from "react";
import { 
  Users, DoorOpen, Play, CheckCircle2, UserCheck, AlertTriangle, 
  Search, Plus, Bell, RefreshCw, Calendar, Phone, Activity,
  Tv, Sparkles, LogIn, Clock, ArrowRight, ShieldAlert, BadgeInfo
} from "lucide-react";
import { useAppointments } from "@/contexts/AppointmentContext";
import { useEmr } from "@/contexts/EmrContext";
import { PageHeader } from "@/components/shared/PageHeader";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GlassCard } from "@/components/cards/GlassCard";
import { useToast } from "@/components/ui/use-toast";

interface RoomStatus {
  id: string;
  name: string;
  status: "Available" | "Consultation" | "Cleaning" | "Surgery";
  doctor: string;
  patient: string;
}

const INITIAL_ROOMS: RoomStatus[] = [
  { id: "r1", name: "Room 1", status: "Available", doctor: "Dr. Ananya Sharma", patient: "" },
  { id: "r2", name: "Room 2", status: "Consultation", doctor: "Dr. Suresh Kumar", patient: "Rahul Mehta" },
  { id: "r3", name: "Room 3", status: "Cleaning", doctor: "", patient: "" },
  { id: "r4", name: "Room 4", status: "Surgery", doctor: "Dr. Priya Nair", patient: "Dr. Vikram Sethi" }
];

export default function ReceptionCommandPage() {
  const { toast } = useToast();
  const { appointments, addAppointment, updateAppointmentStatus } = useAppointments();
  const { recordsList } = useEmr();

  const [activeTab, setActiveTab] = React.useState<"console" | "register" | "search" | "tv">("console");
  const [rooms, setRooms] = React.useState<RoomStatus[]>(INITIAL_ROOMS);
  
  // Registration state
  const [walkinName, setWalkinName] = React.useState("");
  const [walkinPhone, setWalkinPhone] = React.useState("");
  const [walkinAge, setWalkinAge] = React.useState("");
  const [walkinGender, setWalkinGender] = React.useState("Male");
  const [walkinComplaint, setWalkinComplaint] = React.useState("");
  const [assignedDocId, setAssignedDocId] = React.useState("doc-ananya");
  const [assignedDocName, setAssignedDocName] = React.useState("Dr. Ananya Sharma");

  // Search state
  const [searchQuery, setSearchQuery] = React.useState("");
  const [generatedTokens, setGeneratedTokens] = React.useState<Record<string, string>>({
    "apt-101": "A021",
    "apt-102": "A022",
    "appt-1": "A023"
  });

  const getDocName = (id: string) => {
    return id === "doc-ananya" ? "Dr. Ananya Sharma" : "Dr. Suresh Kumar";
  };

  const handleDocChange = (id: string) => {
    setAssignedDocId(id);
    setAssignedDocName(getDocName(id));
  };

  // Get statistics
  const todayStr = new Date().toISOString().split("T")[0];
  const todayAppts = appointments.filter((a) => a.date === todayStr);
  const totalToday = todayAppts.length;
  const waitingCount = todayAppts.filter((a) => a.status === "checked-in" || a.status === "waiting").length;
  const inProgressCount = todayAppts.filter((a) => a.status === "consultation-started").length;
  const completedCount = todayAppts.filter((a) => a.status === "completed").length;
  const emergencyCount = todayAppts.filter((a) => a.service?.toLowerCase().includes("pain") || a.service?.toLowerCase().includes("severe")).length;

  const handleRegisterWalkin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!walkinName || !walkinPhone || !walkinComplaint) {
      toast({
        variant: "error",
        title: "Registration Failed",
        description: "Please fill in all patient profile fields.",
      });
      return;
    }

    const tokenNum = `A0${24 + Object.keys(generatedTokens).length}`;
    
    // 1. Add walk-in appointment to AppointmentContext
    const newAppt = await addAppointment({
      patientId: `pat-${Math.floor(1000 + Math.random() * 9000)}`,
      patientName: walkinName,
      doctorId: assignedDocId,
      doctorName: assignedDocName,
      service: walkinComplaint,
      date: todayStr,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      duration: 30,
      status: "checked-in",
      notes: "Walk-in registration at reception desk."
    });

    // 2. Assign waiting room Token
    setGeneratedTokens(prev => ({
      ...prev,
      [newAppt.id]: tokenNum
    }));

    toast({
      title: "Walk-in Registered",
      description: `Patient ${walkinName} checked in. Token allocated: ${tokenNum}`,
    });

    // Reset inputs
    setWalkinName("");
    setWalkinPhone("");
    setWalkinAge("");
    setWalkinComplaint("");
    setActiveTab("console");
  };

  const handleCheckIn = async (apptId: string) => {
    const tokenNum = `A0${24 + Object.keys(generatedTokens).length}`;
    await updateAppointmentStatus(apptId, "checked-in");
    
    setGeneratedTokens(prev => ({
      ...prev,
      [apptId]: tokenNum
    }));

    toast({
      title: "Patient Checked In",
      description: `Token generated: ${tokenNum}`,
    });
  };

  const handleStatusChange = async (id: string, newStatus: any) => {
    await updateAppointmentStatus(id, newStatus);
    
    // Sync Room status on starting consultation
    if (newStatus === "consultation-started") {
      const appt = appointments.find(a => a.id === id);
      if (appt) {
        setRooms(prevRooms => 
          prevRooms.map(r => r.id === "r1" ? { ...r, status: "Consultation", doctor: appt.doctorName, patient: appt.patientName } : r)
        );
      }
    }
  };

  // Now serving details
  const activeConsultation = todayAppts.find(a => a.status === "consultation-started");
  const nextUpAppt = todayAppts.find(a => a.status === "checked-in" || a.status === "waiting");

  return (
    <div className="flex flex-col gap-6 text-left">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-border/60 pb-5">
        <PageHeader
          title="Reception Command Center"
          subtitle="Front-desk patient journey tracker, walk-in registrations, and room allocations."
          breadcrumbs={[
            { label: "Dashboard", href: "/dashboard" },
            { label: "Reception Manager" }
          ]}
        />

        <div className="flex items-center gap-2 shrink-0">
          <Button variant="outline" size="sm" onClick={() => setActiveTab("tv")} leftIcon={<Tv className="h-4 w-4" />}>
            TV Display Board
          </Button>
          <Button variant="gradient" size="sm" onClick={() => setActiveTab("register")} leftIcon={<Plus className="h-4 w-4" />}>
            New Walk-in
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-border pb-px overflow-x-auto">
        <button
          onClick={() => setActiveTab("console")}
          className={`pb-2.5 px-4 font-bold text-xs border-b-2 transition-all shrink-0 ${activeTab === "console" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
        >
          Journey Console
        </button>
        <button
          onClick={() => setActiveTab("register")}
          className={`pb-2.5 px-4 font-bold text-xs border-b-2 transition-all shrink-0 ${activeTab === "register" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
        >
          Walk-in Register
        </button>
        <button
          onClick={() => setActiveTab("search")}
          className={`pb-2.5 px-4 font-bold text-xs border-b-2 transition-all shrink-0 ${activeTab === "search" ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"}`}
        >
          Patient Directory
        </button>
      </div>

      {/* TAB CONTENT: JOURNEY CONSOLE */}
      {activeTab === "console" && (
        <div className="space-y-6">
          {/* Stats overview */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[
              { label: "Patients Today", value: totalToday, color: "text-foreground" },
              { label: "Waiting Room", value: waitingCount, color: "text-blue-500" },
              { label: "In Treatment", value: inProgressCount, color: "text-teal-500" },
              { label: "Completed", value: completedCount, color: "text-emerald-500" },
              { label: "Severe Pain Case", value: emergencyCount, color: "text-rose-500" }
            ].map((stat, idx) => (
              <div key={idx} className="rounded-2xl border border-border bg-card p-4 shadow-sm">
                <span className="text-[9px] font-black text-muted-foreground/60 uppercase tracking-widest leading-none">
                  {stat.label}
                </span>
                <p className={`text-2xl font-black mt-2 leading-none ${stat.color}`}>{stat.value}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* LEFT: Today's Queue Timeline */}
            <div className="lg:col-span-4 rounded-2xl border border-border bg-card p-5 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-border/60 pb-3">
                <h3 className="text-xs font-bold text-foreground uppercase tracking-wide">Queue List</h3>
                <span className="text-[10px] font-black bg-primary/10 text-primary px-2 py-0.5 rounded">
                  {todayAppts.length} Scheduled
                </span>
              </div>

              <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
                {todayAppts.length === 0 ? (
                  <p className="text-xs text-muted-foreground italic text-center py-8">No appointments scheduled today.</p>
                ) : (
                  todayAppts.map((appt) => (
                    <div key={appt.id} className="rounded-xl border border-border p-3 space-y-2 text-xs">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-extrabold text-foreground">{appt.patientName}</p>
                          <p className="text-[10px] text-muted-foreground mt-0.5">{appt.time} — {appt.service}</p>
                        </div>
                        
                        {generatedTokens[appt.id] ? (
                          <span className="bg-primary/5 text-primary font-mono text-[9px] font-black px-2 py-0.5 rounded border border-primary/10">
                            Token: {generatedTokens[appt.id]}
                          </span>
                        ) : (
                          <Button variant="outline" size="xs" onClick={() => handleCheckIn(appt.id)} className="h-6">
                            Check In
                          </Button>
                        )}
                      </div>

                      <div className="flex justify-between items-center text-[10px] text-muted-foreground pt-1.5 border-t border-border/40">
                        <span>Doc: {appt.doctorName}</span>
                        <span className="capitalize font-bold text-foreground">{appt.status}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* CENTER: Live Serving Board & Waiting room management */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* NOW SERVING BOARD */}
              <GlassCard padding="lg" className="border border-border/80 space-y-4">
                <div className="flex items-center gap-1 text-[10px] font-bold text-primary uppercase tracking-widest">
                  <Activity className="h-3.5 w-3.5 animate-pulse" /> Live queue tracking
                </div>

                <div className="text-center py-4 bg-muted/20 rounded-2xl border border-border/60">
                  <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Now Serving</span>
                  <h4 className="text-4xl font-black text-foreground font-mono mt-1 tracking-tight">
                    {activeConsultation ? generatedTokens[activeConsultation.id] || "Active" : "A023"}
                  </h4>
                  <p className="text-xs font-semibold text-muted-foreground mt-1.5">
                    {activeConsultation ? activeConsultation.patientName : "Rohan Varma"}
                  </p>
                  <p className="text-[10px] text-primary/80 font-bold uppercase mt-1">
                     Room 2 — Dr. Suresh
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs leading-normal">
                  <div className="p-3 bg-card border border-border rounded-xl text-center">
                    <span className="text-[9px] font-bold text-muted-foreground uppercase">Next Up</span>
                    <p className="font-extrabold text-foreground mt-1">
                      {nextUpAppt ? generatedTokens[nextUpAppt.id] || "Pending" : "A024"}
                    </p>
                    <p className="text-[10px] text-muted-foreground truncate">
                      {nextUpAppt ? nextUpAppt.patientName : "Kavitha Reddy"}
                    </p>
                  </div>

                  <div className="p-3 bg-card border border-border rounded-xl text-center flex flex-col justify-between">
                    <span className="text-[9px] font-bold text-muted-foreground uppercase">Actions</span>
                    {nextUpAppt ? (
                      <Button
                        variant="gradient"
                        size="xs"
                        className="w-full mt-1 h-6 text-[10px]"
                        onClick={() => handleStatusChange(nextUpAppt.id, "consultation-started")}
                      >
                        Call Patient
                      </Button>
                    ) : (
                      <span className="text-[10px] text-muted-foreground italic mt-2">Waiting empty</span>
                    )}
                  </div>
                </div>
              </GlassCard>

              {/* Waiting queue board */}
              <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-4">
                <h3 className="text-xs font-bold text-foreground uppercase tracking-wide">Active Waiting Room</h3>
                
                <div className="space-y-2">
                  {todayAppts.filter(a => a.status === "checked-in" || a.status === "waiting").length === 0 ? (
                    <p className="text-xs text-muted-foreground italic text-center py-4">Waiting room is empty.</p>
                  ) : (
                    todayAppts.filter(a => a.status === "checked-in" || a.status === "waiting").map((appt) => (
                      <div key={appt.id} className="flex justify-between items-center rounded-xl border border-border p-2.5 text-xs">
                        <div>
                          <p className="font-bold text-foreground">{appt.patientName}</p>
                          <p className="text-[10px] text-muted-foreground">Token: {generatedTokens[appt.id] || "Pending"} • Doctor: {appt.doctorName}</p>
                        </div>

                        <Button variant="outline" size="xs" onClick={() => handleStatusChange(appt.id, "consultation-started")} leftIcon={<Play className="h-3 w-3" />}>
                          Call
                        </Button>
                      </div>
                    ))
                  )}
                </div>
              </div>

            </div>

            {/* RIGHT: Doctor availability & Room management */}
            <div className="lg:col-span-3 space-y-6">
              
              {/* Emergency prioritize notice */}
              <div className="rounded-2xl border border-rose-500/20 bg-rose-500/5 p-4 space-y-2 text-xs">
                <p className="font-bold text-rose-600 flex items-center gap-1">
                  <AlertTriangle className="h-4 w-4 shrink-0" /> Emergency Alerts
                </p>
                <p className="text-rose-700 dark:text-rose-400 mt-1 leading-relaxed">
                  Patient <strong>Rohan Varma</strong> flagged severe 9/10 pain. Prioritized in queue.
                </p>
              </div>

              {/* Room board */}
              <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-4">
                <h3 className="text-xs font-bold text-foreground uppercase tracking-wide">Room Allocations</h3>
                
                <div className="space-y-3.5">
                  {rooms.map((room) => (
                    <div key={room.id} className="space-y-1 text-xs border-b border-border/40 pb-2 last:border-0">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-foreground">{room.name}</span>
                        <span className={`text-[8px] font-black uppercase px-2 py-0.5 rounded border ${
                          room.status === "Available"
                            ? "bg-green-500/10 text-green-600 border-green-200"
                            : room.status === "Consultation"
                            ? "bg-blue-500/10 text-blue-600 border-blue-200"
                            : room.status === "Cleaning"
                            ? "bg-amber-500/10 text-amber-600 border-amber-200"
                            : "bg-rose-500/10 text-rose-600 border-rose-200"
                        }`}>
                          {room.status}
                        </span>
                      </div>
                      
                      {room.doctor && (
                        <p className="text-[10px] text-muted-foreground">
                          {room.doctor} {room.patient && `— ${room.patient}`}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* TAB CONTENT: WALK-IN REGISTER */}
      {activeTab === "register" && (
        <GlassCard padding="lg" className="border border-border/80 max-w-xl mx-auto space-y-6">
          <div>
            <h3 className="text-base font-bold text-foreground">New Walk-in Patient Registration</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Register slot details and allocate queue token.</p>
          </div>

          <form onSubmit={handleRegisterWalkin} className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Full Name"
                placeholder="e.g. Amit Patel"
                value={walkinName}
                onChange={(e) => setWalkinName(e.target.value)}
              />
              <Input
                label="Phone Number"
                placeholder="e.g. +91 99201 99201"
                value={walkinPhone}
                onChange={(e) => setWalkinPhone(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Age"
                placeholder="e.g. 29"
                value={walkinAge}
                onChange={(e) => setWalkinAge(e.target.value)}
              />
              <div className="flex flex-col gap-1.5">
                <label className="font-semibold text-foreground">Gender</label>
                <select
                  value={walkinGender}
                  onChange={(e) => setWalkinGender(e.target.value)}
                  className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-1 focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="font-semibold text-foreground">Assign Surgeon</label>
                <select
                  value={assignedDocId}
                  onChange={(e) => handleDocChange(e.target.value)}
                  className="flex h-10 w-full rounded-xl border border-input bg-background px-3 py-1 focus:outline-none focus:ring-1 focus:ring-primary"
                >
                  <option value="doc-ananya">Dr. Ananya Sharma</option>
                  <option value="doc-suresh">Dr. Suresh Kumar</option>
                </select>
              </div>
              <Input
                label="Chief Complaint"
                placeholder="e.g. Severe toothache"
                value={walkinComplaint}
                onChange={(e) => setWalkinComplaint(e.target.value)}
              />
            </div>

            <div className="border-t border-border/60 pt-4 flex gap-3">
              <Button type="button" variant="outline" className="flex-1" onClick={() => setActiveTab("console")}>
                Cancel
              </Button>
              <Button type="submit" variant="gradient" className="flex-1" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Register & Issue Token
              </Button>
            </div>
          </form>
        </GlassCard>
      )}

      {/* TAB CONTENT: PATIENT SEARCH DIRECTORY */}
      {activeTab === "search" && (
        <div className="space-y-6">
          <div className="max-w-md">
            <Input
              placeholder="Search patients by name or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search className="h-4.5 w-4.5" />}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recordsList
              .filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
              .map((patient) => (
                <div key={patient.id} className="rounded-2xl border border-border bg-card p-4 flex justify-between items-center text-xs">
                  <div>
                    <h4 className="font-extrabold text-foreground">{patient.name}</h4>
                    <p className="text-[10px] text-muted-foreground mt-0.5">ID: {patient.id} • {patient.age} y/o • {patient.gender}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Emergency: {patient.emergencyContact.name} ({patient.emergencyContact.phone})</p>
                  </div>

                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      const alreadyScheduled = appointments.find(a => a.patientId === patient.id && a.date === todayStr);
                      if (alreadyScheduled) {
                        handleCheckIn(alreadyScheduled.id);
                      } else {
                        // Create walk-in session automatically
                        setWalkinName(patient.name);
                        setWalkinAge(patient.age);
                        setWalkinGender(patient.gender);
                        setWalkinComplaint("Recall Checkup");
                        setActiveTab("register");
                      }
                    }}
                    leftIcon={<LogIn className="h-4 w-4" />}
                  >
                    Check In
                  </Button>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT: TV WAITING ROOM BOARD */}
      {activeTab === "tv" && (
        <div className="rounded-3xl border border-border bg-slate-950 text-white p-8 text-center space-y-8 min-h-[500px]">
          <div>
            <h2 className="text-lg font-black tracking-widest text-slate-400 uppercase">DentalAI OS Queue Monitor</h2>
            <p className="text-[10px] text-slate-500 mt-1">Please prepare your ticket and wait for announcement</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            
            {/* Now Serving Big Board */}
            <div className="rounded-2xl bg-slate-900 border border-slate-800 p-8 flex flex-col justify-center space-y-4">
              <span className="text-[10px] font-black tracking-widest text-primary uppercase">Now Serving</span>
              <h3 className="text-7xl font-black font-mono text-white tracking-wider animate-pulse">
                {activeConsultation ? generatedTokens[activeConsultation.id] || "A023" : "A023"}
              </h3>
              <div className="space-y-1">
                <p className="text-xl font-bold">{activeConsultation ? activeConsultation.patientName : "Rohan Varma"}</p>
                <p className="text-xs text-slate-400 font-bold uppercase">
                  Room 2 — Dr. Suresh Kumar
                </p>
              </div>
            </div>

            {/* Next Up Board */}
            <div className="rounded-2xl bg-slate-900/60 border border-slate-950 p-6 flex flex-col justify-between text-left space-y-4">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-800 pb-2">Next In Queue</h4>
              
              <div className="space-y-3">
                {todayAppts.filter(a => a.status === "checked-in" || a.status === "waiting").slice(0, 3).map((a, i) => (
                  <div key={i} className="flex justify-between items-center py-1">
                    <div>
                      <span className="font-mono text-base font-extrabold text-white mr-3">{generatedTokens[a.id] || `A02${4+i}`}</span>
                      <span className="text-sm font-semibold text-slate-300">{a.patientName}</span>
                    </div>
                    <span className="text-xs text-slate-500">Doc: {a.doctorName.split(" ").pop()}</span>
                  </div>
                ))}
                
                {todayAppts.filter(a => a.status === "checked-in" || a.status === "waiting").length === 0 && (
                  <p className="text-xs text-slate-500 italic py-4">No patients currently waiting.</p>
                )}
              </div>

              <div className="border-t border-slate-800 pt-3 text-[10px] text-slate-500 flex items-center gap-1.5">
                <BadgeInfo className="h-4 w-4" /> Sound alerts are activated automatically.
              </div>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
