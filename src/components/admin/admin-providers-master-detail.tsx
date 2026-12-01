"use client";

import { useState } from "react";
import Link from "next/link";
import type { ProviderProfile, VerificationStatus } from "@prisma/client";
import { ArrowRight, ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { RATE_UNIT_LABELS } from "@/lib/validations/provider-profile";
import { ProviderModerationActions } from "@/components/admin/provider-moderation-actions";
import { ProfilePreviewCard } from "@/components/provider/profile-preview-card";
import { Avatar } from "@/components/ui/avatar";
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
      <Card className="p-8 text-center text-sm text-text-secondary">
        No {status.toLowerCase()} providers match your filter.
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
      {/* Left list */}
      <Card className="divide-y divide-border overflow-hidden lg:col-span-5">
        {items.map((prov) => {
          const isDriver = prov.type === "DRIVER";
          const isSelected = selected?.id === prov.id;

          return (
            <div key={prov.id}>
              {/* Mobile: link directly to detail page */}
              <Link
                href={`/admin/providers/${prov.id}`}
                className="flex items-center justify-between gap-3 p-4 hover:bg-inset lg:hidden"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar
                    src={prov.user.image}
                    name={prov.user.name}
                    size="md"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="truncate text-sm font-semibold text-ink">
                        {prov.user.name ?? "Unnamed"}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-text-secondary">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isDriver
                              ? "bg-category-driver"
                              : "bg-category-maid"
                          }`}
                          aria-hidden="true"
                        />
                        {isDriver ? "Driver" : "Maid"}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-text-secondary">
                      {prov.locality}, {prov.city} · ₹
                      {prov.rateAmount.toLocaleString("en-IN")}{" "}
                      {RATE_UNIT_LABELS[prov.rateUnit]}
                    </p>
                  </div>
                </div>
                <ArrowRight
                  className="h-4 w-4 shrink-0 text-text-secondary"
                  strokeWidth={1.75}
                />
              </Link>

              {/* Desktop: selectable master-detail row */}
              <button
                type="button"
                onClick={() => setSelectedId(prov.id)}
                className={cn(
                  "hidden w-full p-4 text-left transition-colors lg:block cursor-pointer",
                  isSelected
                    ? "bg-inset ring-2 ring-inset ring-ink"
                    : "bg-card hover:bg-inset/60"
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
                      <p className="truncate text-sm font-semibold text-ink">
                        {prov.user.name ?? "Unnamed"}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-text-secondary">
                        <MapPin className="h-3 w-3 shrink-0" strokeWidth={1.75} />
                        <span className="truncate">
                          {prov.locality}, {prov.city}
                        </span>
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-2.5 py-0.5 text-xs font-medium text-ink">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isDriver ? "bg-category-driver" : "bg-category-maid"
                      }`}
                      aria-hidden="true"
                    />
                    <span>{isDriver ? "Driver" : "Maid"}</span>
                  </span>
                </div>
                <div className="mt-2.5 flex items-center justify-between text-xs text-text-secondary tabular-nums">
                  <span>
                    ₹{prov.rateAmount.toLocaleString("en-IN")}{" "}
                    {RATE_UNIT_LABELS[prov.rateUnit]}
                  </span>
                  <span>{prov.experienceYears} yrs exp</span>
                </div>
              </button>
            </div>
          );
        })}
      </Card>

      {/* Right sticky detail preview (desktop) */}
      {selected && (
        <div className="hidden space-y-4 lg:sticky lg:top-20 lg:col-span-7 lg:block">
          <Card className="space-y-4 p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1 text-xs font-medium text-text-secondary">
                <p className="flex items-center gap-2 text-ink">
                  <Mail className="h-4 w-4 text-text-secondary" strokeWidth={1.75} />
                  <span>{selected.user.email}</span>
                </p>
                {selected.user.phone && (
                  <p className="flex items-center gap-2 text-ink">
                    <Phone className="h-4 w-4 text-text-secondary" strokeWidth={1.75} />
                    <span>{selected.user.phone}</span>
                  </p>
                )}
              </div>

              <Link
                href={`/admin/providers/${selected.id}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-ink"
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
                <div className="rounded-[10px] border border-status-danger/25 bg-status-danger-bg p-3.5 text-sm font-medium text-status-danger">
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
