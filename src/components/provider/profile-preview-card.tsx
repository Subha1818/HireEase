import type { ProviderProfile } from "@prisma/client";
import {
  Briefcase,
  Calendar,
  Car,
  Clock,
  Home,
  Languages,
  MapPin,
  Pencil,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  DAY_OPTIONS,
  RATE_UNIT_LABELS,
} from "@/lib/validations/provider-profile";

interface ProfilePreviewCardProps {
  profile: ProviderProfile;
  userName: string | null;
  userImage: string | null;
  onEdit?: () => void;
}

function getVerificationBadge(status: ProviderProfile["verificationStatus"]) {
  switch (status) {
    case "VERIFIED":
      return (
        <Badge variant="lime">
          <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
          Verified
        </Badge>
      );
    case "REJECTED":
      return (
        <Badge variant="danger">
          <ShieldAlert className="h-3.5 w-3.5" strokeWidth={2} />
          Needs review
        </Badge>
      );
    default:
      return (
        <Badge variant="warning">
          <Clock className="h-3.5 w-3.5" strokeWidth={2} />
          Verification pending
        </Badge>
      );
  }
}

export function ProfilePreviewCard({
  profile,
  userName,
  userImage,
  onEdit,
}: ProfilePreviewCardProps) {
  const isDriver = profile.type === "DRIVER";
  const dayLabelMap = new Map<string, string>(
    DAY_OPTIONS.map((d) => [d.value, d.label])
  );

  return (
    <Card className="overflow-hidden">
      <div
        className={`flex items-center justify-between border-b border-border px-6 py-3 ${
          isDriver ? "bg-danger-soft text-danger" : "bg-surface text-ink"
        }`}
      >
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide">
          {isDriver ? (
            <Car className="h-4 w-4" strokeWidth={2} />
          ) : (
            <Home className="h-4 w-4" strokeWidth={2} />
          )}
          {isDriver ? "Driver Profile" : "Maid Profile"}
        </span>
        <span className="rounded-full border border-border bg-white px-2.5 py-0.5 text-xs font-bold text-ink">
          {profile.isAvailable ? "Available now" : "Currently paused"}
        </span>
      </div>

      <CardHeader className="gap-5 border-b border-border pb-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <Avatar src={userImage} name={userName} size="lg" />
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <h2 className="font-semibold text-2xl font-extrabold text-ink">
                  {userName ?? "Service Provider"}
                </h2>
                {getVerificationBadge(profile.verificationStatus)}
              </div>

              <p className="text-base font-semibold text-muted-foreground">
                {profile.headline}
              </p>
            </div>
          </div>

          {onEdit && (
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={onEdit}
              className="self-start"
            >
              <Pencil className="h-4 w-4" strokeWidth={2} />
              <span>Edit</span>
            </Button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-3 rounded-2xl border border-border bg-surface p-4 sm:grid-cols-3">
          <div className="space-y-0.5">
            <p className="text-xs font-bold text-muted-foreground">Expected rate</p>
            <p className="font-semibold text-lg font-extrabold text-ink">
              ₹{profile.rateAmount.toLocaleString("en-IN")}{" "}
              <span className="font-sans text-sm font-semibold text-muted-foreground">
                {RATE_UNIT_LABELS[profile.rateUnit]}
              </span>
            </p>
          </div>

          <div className="space-y-0.5">
            <p className="text-xs font-bold text-muted-foreground">Experience</p>
            <p className="flex items-center gap-1.5 font-semibold text-lg font-extrabold text-ink">
              <Briefcase className="h-4 w-4 text-ink" strokeWidth={2} />
              <span>
                {profile.experienceYears}{" "}
                {profile.experienceYears === 1 ? "year" : "years"}
              </span>
            </p>
          </div>

          <div className="space-y-0.5">
            <p className="text-xs font-bold text-muted-foreground">Location</p>
            <p className="flex items-start gap-1.5 font-semibold text-lg font-extrabold text-ink">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-ink" strokeWidth={2} />
              <span className="break-words">
                {profile.locality}, {profile.city}
              </span>
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6 pt-6">
        <div className="space-y-2">
          <h3 className="font-semibold text-base font-bold text-ink">About</h3>
          <p className="text-sm font-medium leading-relaxed text-muted-foreground whitespace-pre-line">
            {profile.bio}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 border-t border-border pt-6 md:grid-cols-2">
          <div className="space-y-3">
            <div className="flex items-center gap-2 font-semibold text-sm font-bold text-ink">
              <Calendar className="h-4 w-4 text-ink" strokeWidth={2} />
              <span>Schedule</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {profile.availableDays.map((day) => (
                <span
                  key={day}
                  className="rounded-full border border-border bg-surface px-2.5 py-1 text-xs font-bold text-ink"
                >
                  {dayLabelMap.get(day) ?? day}
                </span>
              ))}
            </div>
            <p className="text-sm font-semibold text-ink">
              Hours: {profile.availableFrom} to {profile.availableTo}
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 font-semibold text-sm font-bold text-ink">
              <Languages className="h-4 w-4 text-ink" strokeWidth={2} />
              <span>Languages spoken</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {profile.languages.map((lang) => (
                <span
                  key={lang}
                  className="rounded-full border border-border bg-surface px-2.5 py-1 text-xs font-bold text-ink"
                >
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6">
          {isDriver ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-muted-foreground">License type</p>
                <p className="text-sm font-bold text-ink">
                  {profile.licenseType ?? "Not specified"}
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-bold text-muted-foreground">
                  Vehicle types
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {profile.vehicleTypes.map((v) => (
                    <span
                      key={v}
                      className="rounded-full border border-border bg-lime px-2.5 py-1 text-xs font-bold text-ink"
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-bold text-muted-foreground">Transmission</p>
                <div className="flex flex-wrap gap-1.5">
                  {profile.transmission.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-border bg-white px-2.5 py-1 text-xs font-bold text-ink"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <p className="text-xs font-bold text-muted-foreground">
                  Services offered
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {profile.services.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-border bg-lime px-2.5 py-1 text-xs font-bold text-white"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-bold text-muted-foreground">
                  Stay preference
                </p>
                <p className="text-sm font-bold text-ink">
                  {profile.liveIn
                    ? "Open to live-in arrangement"
                    : "Daily visits only"}
                </p>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
