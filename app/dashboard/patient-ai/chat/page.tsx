"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, User, Send, ArrowLeft, RefreshCw, Sparkles, CheckCircle2 } from "lucide-react";
import { usePatientAi } from "@/contexts/PatientAiContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GlassCard } from "@/components/cards/GlassCard";
import { useToast } from "@/components/ui/use-toast";
import { PainSlider } from "@/components/patient-ai/PainSlider";
import { InteractiveMouthDiagram } from "@/components/patient-ai/InteractiveMouthDiagram";
import { UploadZone } from "@/components/patient-ai/UploadZone";
import { ThemeSwitch } from "@/components/shared/ThemeSwitch";

interface Message {
  id: string;
  sender: "ai" | "user";
  text: string;
  widget?: React.ReactNode;
}

export default function PatientAiChatPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { currentSession, updatePatientData, addUploadFile, removeUploadFile, finalizeSession } = usePatientAi();

  const [chatStep, setChatStep] = React.useState(1);
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [inputText, setInputText] = React.useState("");
  const [typing, setTyping] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of messages
  React.useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  // Initial welcome message
  React.useEffect(() => {
    if (messages.length === 0) {
      triggerAiMessage("Hello! I am your DentalAI Virtual Assistant. Let's prepare your case file for the doctor. To start, what is your full name?");
    }
  }, []);

  const triggerAiMessage = async (text: string, widget?: React.ReactNode) => {
    setTyping(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setTyping(false);
    
    setMessages((prev) => [
      ...prev,
      {
        id: `msg-${Math.random().toString(36).substr(2, 9)}`,
        sender: "ai",
        text,
        widget,
      },
    ]);
  };

  const handleSendUserMessage = async (text: string) => {
    if (!text.trim()) return;

    // Add user message to state
    setMessages((prev) => [
      ...prev,
      {
        id: `msg-${Math.random().toString(36).substr(2, 9)}`,
        sender: "user",
        text,
      },
    ]);
    setInputText("");

    // Advance flow
    processIntakeFlow(text);
  };

  // Stepped intake flow processing logic
  const processIntakeFlow = async (userAnswer: string) => {
    const data = currentSession?.patientData;

    if (chatStep === 1) {
      // Step 1: Name gathered
      updatePatientData({ name: userAnswer });
      setChatStep(2);
      await triggerAiMessage(`Thanks, ${userAnswer}. How old are you, and what is your gender? (e.g. 28, Male)`);
    } 
    else if (chatStep === 2) {
      // Step 2: Age/Gender gathered
      const parts = userAnswer.split(",");
      const age = parts[0]?.trim() || "25";
      const gender = parts[1]?.trim() || "Prefer not to say";
      updatePatientData({ age, gender });
      setChatStep(3);
      await triggerAiMessage("Got it. In your own words, what is the chief complaint bringing you in today? (e.g., 'cracked tooth in upper jaw', 'wisdom teeth pain')");
    } 
    else if (chatStep === 3) {
      // Step 3: Chief Complaint gathered
      updatePatientData({ chiefComplaint: userAnswer });
      setChatStep(4);
      
      // We will render the pain slider inline
      await triggerAiMessage(
        "Understood. On a scale of 0 to 10 (where 0 is no pain, and 10 is absolute emergency), how would you rate the pain?",
        <PainSlider
          value={data?.painLevel || 0}
          onChange={(val) => {
            updatePatientData({ painLevel: val });
          }}
        />
      );
    } 
    else if (chatStep === 4) {
      // Step 4: Pain scale completed (they clicked Send after selecting)
      setChatStep(5);
      await triggerAiMessage(
        "Where is the pain located? Select the corresponding jaw quadrant on the mouth map:",
        <InteractiveMouthDiagram
          value={data?.painLocation || ""}
          onChange={(val) => {
            updatePatientData({ painLocation: val });
          }}
        />
      );
    } 
    else if (chatStep === 5) {
      // Step 5: Location quadrant selected
      setChatStep(6);
      await triggerAiMessage(
        "Are you experiencing any of these common symptoms? Please enter them or type 'None':\n• Swelling\n• Gum Bleeding\n• Sensitivity to Cold/Hot\n• Toothache",
      );
    } 
    else if (chatStep === 6) {
      // Step 6: Symptoms
      const symps = userAnswer.toLowerCase().split(",").map((s) => s.trim());
      updatePatientData({ symptoms: symps });
      setChatStep(7);
      await triggerAiMessage(
        "Do you have any existing medical conditions (e.g., Diabetes, Hypertension, Pregnancy) or drug allergies (e.g., Penicillin, Latex)? Describe them or type 'None':"
      );
    } 
    else if (chatStep === 7) {
      // Step 7: History & Allergies
      const parts = userAnswer.split(",");
      const medicalHistory = parts[0]?.trim() ? [parts[0].trim()] : [];
      const allergies = parts[1]?.trim() ? [parts[1].trim()] : [];
      
      updatePatientData({
        medicalHistory,
        allergies,
      });
      setChatStep(8);
      await triggerAiMessage(
        "List any daily medications you take and your emergency contact's name & phone number:"
      );
    } 
    else if (chatStep === 8) {
      // Step 8: Medications & Contacts
      const parts = userAnswer.split(",");
      updatePatientData({
        currentMedicines: parts[0]?.trim() || "None",
        emergencyContact: parts[1]?.trim() || "Not provided",
      });
      setChatStep(9);
      await triggerAiMessage(
        "Almost done. If you have any X-rays, clinical reports, photos, or prescription slips, drop them below:",
        <UploadZone
          files={currentSession?.uploads || []}
          onUpload={(f) => addUploadFile(f)}
          onRemove={(name) => removeUploadFile(name)}
        />
      );
    } 
    else if (chatStep === 9) {
      // Step 9: Finalize
      setChatStep(10);
      await triggerAiMessage("Generating clinical intake summary... Ready to send to the doctor!");
    }
  };

  const handleBypassSubmit = async () => {
    // Fill state with mock details
    updatePatientData({
      name: "Rohan Varma",
      age: "32",
      gender: "Male",
      chiefComplaint: "Severe throbbing pain in my lower left molar. It keeping me awake at night.",
      painLevel: 9,
      painLocation: "Lower Left",
      symptoms: ["toothache", "swelling", "hot-sensitivity"],
      medicalHistory: ["Hypertension"],
      allergies: ["Penicillin"],
      currentMedicines: "Amlodipine 5mg",
      emergencyContact: "Anjali Varma — 9876543210",
    });

    toast({
      title: "Intake Compiled",
      description: "Triage profile generated successfully.",
    });

    setTyping(true);
    const finalized = await finalizeSession();
    setTyping(false);
    router.push("/dashboard/patient-ai/summary");
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      {/* Header bar */}
      <header className="fixed top-0 inset-x-0 h-16 border-b border-border bg-background/80 backdrop-blur-md z-50 flex items-center justify-between px-6">
        <div className="flex items-center gap-3">
          <Button variant="outline" size="icon-sm" asChild>
            <Link href="/dashboard/patient-ai" aria-label="Go back">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <h1 className="text-sm font-bold text-foreground">Intake Assistant</h1>
            <p className="text-[10px] text-muted-foreground">Session ID: {currentSession?.id || "Starting..."}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Skip helper */}
          <Button
            variant="outline"
            size="xs"
            onClick={handleBypassSubmit}
            className="text-primary hover:bg-primary/5 hover:border-primary/40 border-primary/20"
          >
            ⚡ Bypass to Summary
          </Button>
          <ThemeSwitch />
        </div>
      </header>

      {/* Messages area */}
      <main className="flex-1 max-w-2xl mx-auto w-full pt-20 pb-28 px-4 flex flex-col justify-between">
        <div className="space-y-4 py-4 flex-1">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 items-start ${
                msg.sender === "user" ? "flex-row-reverse" : ""
              }`}
            >
              {/* Avatar */}
              <div
                className={`h-8 w-8 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                  msg.sender === "ai"
                    ? "bg-primary/10 text-primary border border-primary/20"
                    : "bg-gradient-primary text-white"
                }`}
              >
                {msg.sender === "ai" ? <Bot className="h-4.5 w-4.5" /> : <User className="h-4.5 w-4.5" />}
              </div>

              {/* Message Bubble */}
              <div className="space-y-3 max-w-[85%]">
                <div
                  className={`rounded-2xl p-4 text-xs leading-relaxed shadow-sm ${
                    msg.sender === "user"
                      ? "bg-primary text-white font-medium"
                      : "bg-card border border-border text-foreground"
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>

                {/* Inline widget if any */}
                {msg.widget && (
                  <div className="w-full">
                    {msg.widget}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {typing && (
            <div className="flex gap-3 items-start">
              <div className="h-8 w-8 rounded-xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center shrink-0">
                <Bot className="h-4.5 w-4.5" />
              </div>
              <div className="rounded-2xl border border-border bg-card p-3 shadow-sm flex items-center gap-1">
                <span className="h-1.5 w-1.5 bg-muted-foreground/60 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="h-1.5 w-1.5 bg-muted-foreground/60 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="h-1.5 w-1.5 bg-muted-foreground/60 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          )}

          <div ref={scrollRef} />
        </div>
      </main>

      {/* Input bar */}
      <footer className="fixed bottom-0 inset-x-0 border-t border-border bg-background/80 backdrop-blur-md py-4 px-6 z-40">
        <div className="max-w-2xl mx-auto w-full flex items-center gap-2">
          {chatStep === 10 ? (
            <Button
              variant="gradient"
              className="w-full"
              size="lg"
              leftIcon={<CheckCircle2 className="h-5 w-5" />}
              onClick={async () => {
                setTyping(true);
                await finalizeSession();
                setTyping(false);
                router.push("/dashboard/patient-ai/summary");
              }}
            >
              Analyze & Compile Intake
            </Button>
          ) : (
            <>
              <Input
                placeholder={
                  chatStep === 4
                    ? "Adjust pain slider then type any details..."
                    : chatStep === 5
                    ? "Click mouth quadrant then type details..."
                    : chatStep === 9
                    ? "Drop files above then type 'Submit' to proceed..."
                    : "Type your answer here..."
                }
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendUserMessage(inputText)}
                className="flex-1"
              />
              <Button
                variant="gradient"
                size="icon"
                onClick={() => handleSendUserMessage(inputText)}
                disabled={!inputText.trim()}
              >
                <Send className="h-4.5 w-4.5" />
              </Button>
            </>
          )}
        </div>
      </footer>
    </div>
  );
}
