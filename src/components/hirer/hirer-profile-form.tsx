"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  updateHirerProfile,
  type HirerProfileInput,
} from "@/actions/hirer-profile";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface HirerProfileFormProps {
  initialData: {
    name: string;
    email: string;
    image: string | null;
    phone: string;
    city: string;
    defaultAddress: string;
  };
}

export function HirerProfileForm({ initialData }: HirerProfileFormProps) {
  const router = useRouter();
  const [name, setName] = useState(initialData.name);
  const [phone, setPhone] = useState(initialData.phone);
  const [city, setCity] = useState(initialData.city);
  const [defaultAddress, setDefaultAddress] = useState(
    initialData.defaultAddress
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setToast(null);
    setIsSubmitting(true);

    try {
      const payload: HirerProfileInput = {
        name,
        phone,
        city,
        defaultAddress,
      };
      const result = await updateHirerProfile(payload);

      if (!result.success) {
        setToast({ type: "error", message: result.error });
        return;
      }

      setToast({
        type: "success",
        message: "Profile updated.",
      });
      router.refresh();
    } catch {
      setToast({
        type: "error",
        message: "Could not save profile. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="border-b border-border bg-surface">
        <div className="flex items-center gap-4">
          <Avatar
            src={initialData.image}
            name={initialData.name}
            size="lg"
          />
          <div>
            <CardTitle className="font-semibold text-2xl font-extrabold">
              Account profile
            </CardTitle>
            <p className="text-sm font-medium text-muted-foreground">
              {initialData.email}
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-6">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="hirer-name">Full name</Label>
            <Input
              id="hirer-name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="hirer-phone">Phone number</Label>
              <Input
                id="hirer-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="98765 43210"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="hirer-city">City</Label>
              <Input
                id="hirer-city"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Bengaluru"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="hirer-address">
              Default service address (optional)
            </Label>
            <Input
              id="hirer-address"
              value={defaultAddress}
              onChange={(e) => setDefaultAddress(e.target.value)}
              placeholder="House/Flat no., building name, street"
            />
            <p className="text-xs font-medium text-muted-foreground">
              Used to prefill hire requests. Kept private until a provider
              accepts.
            </p>
          </div>

          {toast && (
            <div
              role="status"
              className={`rounded-2xl border border-border px-4 py-3 text-sm font-bold ${
                toast.type === "error"
                  ? "bg-danger-soft text-danger"
                  : "bg-lime text-ink"
              }`}
            >
              {toast.message}
            </div>
          )}

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving changes..." : "Save profile"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
