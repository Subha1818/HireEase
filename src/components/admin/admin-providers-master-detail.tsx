"use client";

import { useState } from "react";
import Link from "next/link";
import type { ProviderProfile, VerificationStatus } from "@prisma/client";
import {
  ArrowRight,
  Car,
  ExternalLink,
  Home,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { RATE_UNIT_LABELS } from "@/lib/validations/provider-profile";
import { ProviderModerationActions } from "@/components/admin/provider-moderation-actions";
import { ProfilePreviewCard } from "@/components/provider/profile-preview-card";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export type AdminProviderListItem = ProviderProfile & {
  user: {
    name: string | null;
    image: string | null;
    email: string;
    phone: string | null;
  };
};

interface AdminProvidersMasterDetailProps {
  items: AdminProviderListItem[];
  status: VerificationStatus;
}

export function AdminProvidersMasterDetail({
  items,
  status,
}: AdminProvidersMasterDetailProps) {
  const [selectedId, setSelectedId] = useState<string>(items[0]?.id ?? "");

  const selected =
    items.find((item) => item.id === selectedId) ?? items[0] ?? null;

  if (items.length === 0) {
    return (
      <Card className="bg-inset p-8 text-center text-sm font-medium text-muted-foreground">
        No {status.toLowerCase()} providers match your filter.
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      {/* Left list */}
      <div className="space-y-3 lg:col-span-5">
        {items.map((prov) => {
          const isDriver = prov.type === "DRIVER";
          const isSelected = selected?.id === prov.id;

          return (
            <div key={prov.id}>
              {/* Mobile: link directly to detail page */}
              <Link
                href={`/admin/providers/${prov.id}`}
                className="block lg:hidden"
              >
                <Card className="hx-card-interactive flex items-center justify-between gap-3 p-4">
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar
                      src={prov.user.image}
                      name={prov.user.name}
                      size="md"
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="truncate font-bold text-ink">
                          {prov.user.name ?? "Unnamed"}
                        </span>
                        <Badge variant={isDriver ? "slate" : "tan"}>
                          {isDriver ? "Driver" : "Maid"}
                        </Badge>
                      </div>
                      <p className="mt-0.5 truncate text-xs font-medium text-muted-foreground">
                        {prov.locality}, {prov.city} · ₹
                        {prov.rateAmount.toLocaleString("en-IN")}{" "}
                        {RATE_UNIT_LABELS[prov.rateUnit]}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-muted-foreground"
                    strokeWidth={1.75}
                  />
                </Card>
              </Link>

              {/* Desktop: selectable master-detail row */}
              <button
                type="button"
                onClick={() => setSelectedId(prov.id)}
                className="hidden w-full text-left lg:block"
              >
                <Card
                  className={cn(
                    "p-4 transition-all duration-150",
                    isSelected
                      ? "border-ink bg-card ring-2 ring-lime"
                      : "bg-card hover:bg-inset"
                  )}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <Avatar
                        src={prov.user.image}
                        name={prov.user.name}
                        size="md"
                      />
                      <div className="min-w-0">
                        <p className="truncate font-bold text-ink">
                          {prov.user.name ?? "Unnamed"}
                        </p>
                        <p className="mt-0.5 flex items-center gap-1 truncate text-xs font-medium text-muted-foreground">
                          <MapPin className="h-3 w-3 shrink-0" strokeWidth={1.75} />
                          <span className="truncate">
                            {prov.locality}, {prov.city}
                          </span>
                        </p>
                      </div>
                    </div>
                    <Badge variant={isDriver ? "slate" : "tan"}>
                      {isDriver ? (
                        <Car className="h-3 w-3" strokeWidth={2} />
                      ) : (
                        <Home className="h-3 w-3" strokeWidth={2} />
                      )}
                      <span>{isDriver ? "Driver" : "Maid"}</span>
                    </Badge>
                  </div>
                  <div className="mt-3 flex items-center justify-between text-xs font-medium text-muted-foreground">
                    <span>
                      ₹{prov.rateAmount.toLocaleString("en-IN")}{" "}
                      {RATE_UNIT_LABELS[prov.rateUnit]}
                    </span>
                    <span>{prov.experienceYears} yrs exp</span>
                  </div>
                </Card>
              </button>
            </div>
          );
        })}
      </div>

      {/* Right sticky detail preview (desktop) */}
      {selected && (
        <div className="hidden space-y-4 lg:sticky lg:top-24 lg:col-span-7 lg:block">
          <Card className="space-y-4 p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1 text-xs font-semibold text-muted-foreground">
                <p className="flex items-center gap-2 text-ink">
                  <Mail className="h-4 w-4 text-slate-600" strokeWidth={1.75} />
                  <span>{selected.user.email}</span>
                </p>
                {selected.user.phone && (
                  <p className="flex items-center gap-2 text-ink">
                    <Phone className="h-4 w-4 text-slate-600" strokeWidth={1.75} />
                    <span>{selected.user.phone}</span>
                  </p>
                )}
              </div>

              <Link
                href={`/admin/providers/${selected.id}`}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-ink"
              >
                <span>Open full page</span>
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.75} />
              </Link>
            </div>

            <ProviderModerationActions
              providerProfileId={selected.id}
              currentStatus={selected.verificationStatus}
            />

            {selected.verificationStatus === "REJECTED" &&
              selected.rejectionReason && (
                <div className="rounded-2xl border border-danger/25 bg-danger-soft p-3.5 text-sm font-semibold text-danger">
                  Rejection reason: {selected.rejectionReason}
                </div>
              )}
          </Card>

          <ProfilePreviewCard
            profile={selected}
            userName={selected.user.name}
            userImage={selected.user.image}
          />
        </div>
      )}
    </div>
  );
}
