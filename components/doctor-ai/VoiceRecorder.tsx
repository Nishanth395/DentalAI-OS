"use client";

import * as React from "react";
import { Mic, Pause, Play, Square, Circle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface VoiceRecorderProps {
  isRecording: boolean;
  isPaused: boolean;
  timeElapsed: number;
  onStart: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
}

export function VoiceRecorder({
  isRecording,
  isPaused,
  timeElapsed,
  onStart,
  onPause,
  onResume,
  onStop,
}: VoiceRecorderProps) {
  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60).toString().padStart(2, "0");
    const s = (secs % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  };

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-4 text-center">
      <div className="flex items-center justify-between border-b border-border/60 pb-3">
        <div className="flex items-center gap-2">
          <Mic className={cn("h-4 w-4", isRecording && !isPaused ? "text-red-500 animate-pulse" : "text-muted-foreground")} />
          <span className="text-xs font-bold text-foreground uppercase">Medical Scribe Recorder</span>
        </div>
        
        <span className={cn(
          "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider border",
          isRecording && !isPaused
            ? "bg-red-500/10 text-red-600 border-red-200 animate-pulse"
            : isPaused
            ? "bg-amber-500/10 text-amber-600 border-amber-200"
            : "bg-muted text-muted-foreground border-transparent"
        )}>
          {isRecording && !isPaused ? "Live Scribe" : isPaused ? "Paused" : "Idle"}
        </span>
      </div>

      {/* Timer and Waveforms */}
      <div className="py-2 space-y-3">
        <p className="text-3xl font-black font-mono text-foreground leading-none tracking-tight">
          {formatTime(timeElapsed)}
        </p>

        {/* Audio Level Waveform Simulation */}
        <div className="h-8 flex items-center justify-center gap-0.5 overflow-hidden max-w-[240px] mx-auto">
          {Array.from({ length: 24 }).map((_, i) => {
            // Animate height if recording and not paused
            const height = isRecording && !isPaused ? Math.floor(10 + Math.random() * 26) : 4;
            return (
              <span
                key={i}
                className="w-1 bg-primary rounded-full transition-all duration-150"
                style={{ height: `${height}px` }}
              />
            );
          })}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-center gap-3">
        {!isRecording ? (
          <Button
            variant="gradient"
            className="w-full max-w-[200px]"
            onClick={onStart}
            leftIcon={<Circle className="h-3.5 w-3.5 fill-white" />}
          >
            Start Scribe
          </Button>
        ) : (
          <>
            {isPaused ? (
              <Button variant="outline" size="sm" onClick={onResume} leftIcon={<Play className="h-4 w-4" />}>
                Resume
              </Button>
            ) : (
              <Button variant="outline" size="sm" onClick={onPause} leftIcon={<Pause className="h-4 w-4" />}>
                Pause
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={onStop}
              className="text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 border-red-100 dark:border-red-900/30"
              leftIcon={<Square className="h-3.5 w-3.5 fill-current" />}
            >
              Stop & Scribe
            </Button>
          </>
        )}
      </div>

      <p className="text-[10px] text-muted-foreground/60 leading-none">
        Recording requires prior patient verbal/written authorization.
      </p>
    </div>
  );
}
