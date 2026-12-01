"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  confirmLabel: string;
  confirmVariant?: "default" | "danger" | "accent" | "secondary";
  showNoteInput?: boolean;
  noteLabel?: string;
  notePlaceholder?: string;
  isPending?: boolean;
  onConfirm: (note?: string) => void;
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  confirmVariant = "default",
  showNoteInput = false,
  noteLabel = "Optional note",
  notePlaceholder = "Add a short note (optional)...",
  isPending = false,
  onConfirm,
}: ConfirmDialogProps) {
  const [note, setNote] = useState("");

  function handleConfirm() {
    onConfirm(showNoteInput ? note.trim() || undefined : undefined);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>
        <DialogDescription>{description}</DialogDescription>
      </DialogHeader>

      {showNoteInput && (
        <div className="mt-4 space-y-2">
          <Label htmlFor="confirm-note">{noteLabel}</Label>
          <textarea
            id="confirm-note"
            rows={3}
            maxLength={300}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder={notePlaceholder}
            className="w-full rounded-[10px] border border-border bg-card px-3.5 py-2.5 text-sm font-medium text-ink placeholder:text-muted-foreground/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink"
          />
        </div>
      )}

      <div className="mt-6 flex flex-wrap justify-end gap-3">
        <Button
          type="button"
          variant="secondary"
          size="sm"
          disabled={isPending}
          onClick={() => onOpenChange(false)}
        >
          Keep as is
        </Button>
        <Button
          type="button"
          variant={confirmVariant}
          size="sm"
          disabled={isPending}
          onClick={handleConfirm}
        >
          {isPending ? "Updating..." : confirmLabel}
        </Button>
      </div>
    </Dialog>
  );
}
