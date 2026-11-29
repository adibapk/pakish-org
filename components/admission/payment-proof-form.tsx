"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ADMISSION_NEXT_STEPS_COPY, type PaymentProofCopy } from "@/lib/i18n/next-steps";
import { Textarea } from "@/components/ui/textarea";
import { trackEvent } from "@/lib/analytics";
import { useState } from "react";

interface PaymentProofFormProps {
  requestId: string;
  courseTitle: string;
  copy?: PaymentProofCopy;
}

export function PaymentProofForm({
  requestId,
  courseTitle,
  copy = ADMISSION_NEXT_STEPS_COPY.en.proof,
}: PaymentProofFormProps) {
  const isEnglish = copy === ADMISSION_NEXT_STEPS_COPY.en.proof;
  const [referenceNumber, setReferenceNumber] = useState("");
  const [notes, setNotes] = useState("");
  const [fileName, setFileName] = useState<string | undefined>();
  const [dataUrl, setDataUrl] = useState<string | undefined>();
  const [status, setStatus] = useState<"idle" | "saving" | "done" | "error">(
    "idle"
  );
  const [error, setError] = useState<string | null>(null);

  async function onFileChange(file: File | undefined) {
    setError(null);
    if (!file) {
      setFileName(undefined);
      setDataUrl(undefined);
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError(copy.imageOnly);
      return;
    }

    if (file.size > 1.5 * 1024 * 1024) {
      setError(copy.tooLarge);
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setDataUrl(typeof reader.result === "string" ? reader.result : undefined);
      setFileName(file.name);
    };
    reader.readAsDataURL(file);
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setStatus("saving");
    setError(null);

    try {
      const response = await fetch("/api/admission/payment-proof", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestId,
          referenceNumber,
          notes: notes || undefined,
          screenshotDataUrl: dataUrl,
          screenshotFileName: fileName,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error((isEnglish && data.error) || copy.failed);
      }

      trackEvent("payment_proof_submitted", {
        request_id: requestId,
        course: courseTitle,
      });
      setStatus("done");
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : copy.generic);
    }
  }

  if (status === "done") {
    return (
      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="text-xl">{copy.receivedTitle}</CardTitle>
          <CardDescription>{copy.receivedText}</CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <Card className="border-secondary">
      <CardHeader>
        <CardTitle className="text-xl">{copy.title}</CardTitle>
        <CardDescription>{copy.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="payment-ref">{copy.reference}</Label>
            <Input
              id="payment-ref"
              value={referenceNumber}
              onChange={(event) => setReferenceNumber(event.target.value)}
              placeholder={copy.referencePlaceholder}
              dir="ltr"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="payment-shot">{copy.screenshot}</Label>
            <Input
              id="payment-shot"
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={(event) => onFileChange(event.target.files?.[0])}
            />
            {fileName && (
              <p className="text-xs text-muted-foreground">{copy.selected} <span dir="ltr">{fileName}</span></p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="payment-notes">{copy.notes}</Label>
            <Textarea
              id="payment-notes"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder={copy.notesPlaceholder}
              className="min-h-[80px]"
            />
          </div>

          {error && <p className="text-sm text-destructive">{error}</p>}

          <Button type="submit" disabled={status === "saving"}>
            {status === "saving" ? copy.submitting : copy.submit}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
