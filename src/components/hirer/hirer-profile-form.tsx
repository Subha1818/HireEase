"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  updateHirerProfile,
  type HirerProfileInput,
} from "@/actions/hirer-profile";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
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
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      <Card className="h-fit lg:col-span-4">
        <CardHeader className="items-center text-center">
          <Avatar
            src={initialData.image}
            name={initialData.name}
            size="lg"
          />
          <CardTitle className="mt-2 text-lg font-semibold">
            {name || initialData.name || "Account"}
          </CardTitle>
          <p className="text-xs font-medium text-muted-foreground break-all">
            {initialData.email}
          </p>
          <Badge variant="lime" className="mt-2">
            Hirer
          </Badge>
        </CardHeader>
        <CardContent className="border-t border-border pt-4 text-center text-xs font-medium text-muted-foreground">
          Your phone and default address are only shared after a provider accepts
          your request.
        </CardContent>
      </Card>

      <Card className="lg:col-span-8">
        <CardHeader className="border-b border-border">
          <CardTitle className="text-xl font-semibold">
            Account details
          </CardTitle>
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
                Used to prefill hire requests.
              </p>
            </div>

            {toast && (
              <div
                role="status"
                className={`rounded-2xl border px-4 py-3 text-sm font-semibold ${
                  toast.type === "error"
                    ? "border-danger bg-danger-soft text-danger"
                    : "border-ink bg-lime text-ink"
                }`}
              >
                {toast.message}
              </div>
            )}

            <Button type="submit" loading={isSubmitting}>
              <span>{isSubmitting ? "Saving changes..." : "Save profile"}</span>
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
