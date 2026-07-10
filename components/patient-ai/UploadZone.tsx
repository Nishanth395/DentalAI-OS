"use client";

import * as React from "react";
import { UploadCloud, File, Trash2, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { UploadedFile } from "@/contexts/PatientAiContext";

interface UploadZoneProps {
  files: UploadedFile[];
  onUpload: (file: UploadedFile) => void;
  onRemove: (name: string) => void;
}

export function UploadZone({ files, onUpload, onRemove }: UploadZoneProps) {
  const [uploading, setUploading] = React.useState(false);
  const [progress, setProgress] = React.useState(0);
  const [docType, setDocType] = React.useState<UploadedFile["type"]>("x-ray");
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const simulateUpload = (name: string, type: UploadedFile["type"]) => {
    setUploading(true);
    setProgress(0);
    
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 25;
      if (currentProgress >= 100) {
        clearInterval(interval);
        setProgress(100);
        setUploading(false);
        onUpload({
          name,
          type,
          size: "1.8 MB",
        });
      } else {
        setProgress(currentProgress);
      }
    }, 200);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      simulateUpload(file.name, docType);
    }
  };

  return (
    <div className="space-y-4 w-full p-4 rounded-2xl border border-border bg-card shadow-sm text-left">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div>
          <h4 className="text-sm font-bold text-foreground">Diagnostic Document Upload</h4>
          <p className="text-xs text-muted-foreground mt-0.5">Share scans, X-rays, or insurance policies</p>
        </div>
        <select
          value={docType}
          onChange={(e) => setDocType(e.target.value as UploadedFile["type"])}
          className="text-xs font-bold border border-input rounded-lg bg-background px-2.5 py-1 focus:outline-none focus:ring-1 focus:ring-primary"
        >
          <option value="x-ray">X-ray Scan</option>
          <option value="photo">Photo / Image</option>
          <option value="pdf">Medical Report (PDF)</option>
          <option value="insurance">Insurance Policy</option>
          <option value="prescription">Prescription Slip</option>
        </select>
      </div>

      {/* Drag-drop zone */}
      <div
        onClick={() => !uploading && fileInputRef.current?.click()}
        className={`border-2 border-dashed border-border/80 hover:border-primary/40 rounded-2xl p-6 text-center cursor-pointer transition-all duration-200 ${
          uploading ? "bg-muted/10 pointer-events-none" : "bg-muted/5"
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          onChange={handleFileChange}
          accept="image/*,application/pdf"
        />

        {uploading ? (
          <div className="flex flex-col items-center justify-center space-y-2 py-2">
            <UploadCloud className="h-8 w-8 text-primary animate-bounce" />
            <p className="text-xs font-semibold text-foreground">Uploading files...</p>
            <div className="w-full max-w-[200px] h-1.5 bg-muted rounded-full overflow-hidden mt-1.5">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-2 space-y-2">
            <UploadCloud className="h-8 w-8 text-muted-foreground/60" />
            <p className="text-xs font-semibold text-foreground">Click to pick a diagnostic file</p>
            <p className="text-[10px] text-muted-foreground">Supports JPEG, PNG, PDF up to 10MB</p>
          </div>
        )}
      </div>

      {/* Uploaded files list */}
      {files.length > 0 && (
        <div className="space-y-2 border-t border-border/60 pt-4">
          <p className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest">Uploaded ({files.length})</p>
          
          <div className="space-y-2">
            {files.map((file, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded-xl border border-border bg-card p-3 text-xs"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="h-8 w-8 shrink-0 rounded-lg bg-primary/10 text-primary flex items-center justify-center font-bold uppercase text-[9px]">
                    {file.type.substring(0, 3)}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-foreground truncate">{file.name}</p>
                    <p className="text-[10px] text-muted-foreground">{file.size} — {file.type}</p>
                  </div>
                </div>

                <Button
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => onRemove(file.name)}
                  className="text-muted-foreground hover:text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
