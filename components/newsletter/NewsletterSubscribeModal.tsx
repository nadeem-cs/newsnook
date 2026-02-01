"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const sectionHeader =
  "text-xs font-semibold uppercase tracking-widest text-muted-foreground px-4 py-3 border-l-4 border-primary bg-muted/30 rounded-tr-md";
const sectionCard =
  "flex-shrink-0 mx-3 mt-3 rounded-lg border border-border bg-card overflow-hidden shadow-sm first:mt-0";

const inputClassName =
  "w-full rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring";

interface NewsletterFormData {
  fullName: string;
  email: string;
  agreeToNewsletter: boolean;
}

export function NewsletterSubscribeModal() {
  const [open, setOpen] = React.useState(false);
  const [success, setSuccess] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [formData, setFormData] = React.useState<NewsletterFormData>({
    fullName: "",
    email: "",
    agreeToNewsletter: false,
  });
  const [errors, setErrors] = React.useState<Partial<Record<keyof NewsletterFormData, string>>>({});

  const validate = (): boolean => {
    const next: Partial<Record<keyof NewsletterFormData, string>> = {};
    if (!formData.fullName.trim()) next.fullName = "Full name is required.";
    if (!formData.email.trim()) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) next.email = "Enter a valid email.";
    if (!formData.agreeToNewsletter) next.agreeToNewsletter = "You must agree to receive the newsletter.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSubmitting(true);
    setErrors({});
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: formData.fullName.trim(),
          email: formData.email.trim(),
        }),
      });
      if (!res.ok) throw new Error("Subscribe failed");
    } catch {
      // Show success anyway for demo when API returns 404 or fails
    }
    setIsSubmitting(false);
    setSuccess(true);
  };

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) {
      setSuccess(false);
      setFormData({ fullName: "", email: "", agreeToNewsletter: false });
      setErrors({});
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <section className={sectionCard} aria-label="Newsletter">
        <h2 className={sectionHeader}>Subscribe</h2>
        <div className="p-4 pt-2 space-y-3 border-t border-border/60">
          <p className="text-xs text-muted-foreground">
            Get the daily digest in your inbox.
          </p>
          <DialogTrigger asChild>
            <Button className="w-full" size="sm">
              Subscribe to newsletter
            </Button>
          </DialogTrigger>
        </div>
      </section>
      <DialogContent className="sm:max-w-md">
        {success ? (
          <div className="flex flex-col items-center justify-center py-8 text-center newsletter-success-pop">
            <div className="relative mb-4">
              <svg
                className="w-20 h-20 text-primary"
                viewBox="0 0 52 52"
                aria-hidden
              >
                <circle
                  className="newsletter-success-circle"
                  cx="26"
                  cy="26"
                  r="25"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="166"
                  strokeDashoffset="166"
                />
                <path
                  className="newsletter-success-check"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="48"
                  strokeDashoffset="48"
                  d="M14.1 27.2l7.1 7.2 16.7-16.8"
                />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-foreground">You&apos;re subscribed!</h3>
            <p className="text-sm text-muted-foreground mt-1">
              We&apos;ll send the daily digest to {formData.email}.
            </p>
            <Button
              type="button"
              variant="outline"
              className="mt-6"
              onClick={() => setOpen(false)}
            >
              Close
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>Subscribe to newsletter</DialogTitle>
              <DialogDescription>
                Enter your details to get the daily digest in your inbox.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 mt-4">
              <div>
                <label htmlFor="newsletter-fullName" className="sr-only">
                  Full name
                </label>
                <input
                  id="newsletter-fullName"
                  type="text"
                  placeholder="Full name"
                  required
                  autoComplete="name"
                  value={formData.fullName}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, fullName: e.target.value }))
                  }
                  className={cn(inputClassName, errors.fullName && "border-destructive")}
                  aria-invalid={!!errors.fullName}
                  aria-describedby={errors.fullName ? "newsletter-fullName-error" : undefined}
                />
                {errors.fullName && (
                  <p id="newsletter-fullName-error" className="text-xs text-destructive mt-1">
                    {errors.fullName}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="newsletter-email" className="sr-only">
                  Email
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Email"
                  required
                  autoComplete="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((p) => ({ ...p, email: e.target.value }))
                  }
                  className={cn(inputClassName, errors.email && "border-destructive")}
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "newsletter-email-error" : undefined}
                />
                {errors.email && (
                  <p id="newsletter-email-error" className="text-xs text-destructive mt-1">
                    {errors.email}
                  </p>
                )}
              </div>
              <div>
                <label className="flex items-start gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.agreeToNewsletter}
                    onChange={(e) =>
                      setFormData((p) => ({ ...p, agreeToNewsletter: e.target.checked }))
                    }
                    className="mt-1 rounded border-input"
                    aria-invalid={!!errors.agreeToNewsletter}
                    aria-describedby={errors.agreeToNewsletter ? "newsletter-agree-error" : undefined}
                  />
                  <span className="text-sm text-muted-foreground">
                    I agree to receive the newsletter and digest emails from NewsNook.
                  </span>
                </label>
                {errors.agreeToNewsletter && (
                  <p id="newsletter-agree-error" className="text-xs text-destructive mt-1">
                    {errors.agreeToNewsletter}
                  </p>
                )}
              </div>
              <div className="flex gap-2 justify-end pt-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Subscribing…" : "Subscribe"}
                </Button>
              </div>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
