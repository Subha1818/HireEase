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
        <Badge variant="teal">
          <ShieldCheck className="h-3.5 w-3.5" strokeWidth={1.5} />
          Verified
        </Badge>
      );
    case "REJECTED":
      return (
        <Badge variant="secondary">
          <ShieldAlert className="h-3.5 w-3.5" strokeWidth={1.5} />
          Needs review
        </Badge>
      );
    default:
      return (
        <Badge variant="yellow">
          <Clock className="h-3.5 w-3.5" strokeWidth={1.5} />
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
        className={`h-2 w-full ${isDriver ? "bg-secondary" : "bg-teal"}`}
      />

      <CardHeader className="gap-5 border-b border-border pb-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <Avatar src={userImage} name={userName} size="lg" />
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-xl font-semibold text-foreground">
                  {userName ?? "Service Provider"}
                </h2>
                <Badge variant={isDriver ? "secondary" : "teal"}>
                  {isDriver ? (
                    <Car className="h-3.5 w-3.5" strokeWidth={1.5} />
                  ) : (
                    <Home className="h-3.5 w-3.5" strokeWidth={1.5} />
                  )}
                  {isDriver ? "Driver" : "Maid"}
                </Badge>
                {getVerificationBadge(profile.verificationStatus)}
              </div>

              <p className="text-base font-medium text-foreground-secondary">
                {profile.headline}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 self-start">
            <Badge variant={profile.isAvailable ? "teal" : "neutral"}>
              {profile.isAvailable ? "Available now" : "Currently paused"}
            </Badge>
            {onEdit && (
              <Button type="button" variant="outline" size="sm" onClick={onEdit}>
                <Pencil className="h-4 w-4" strokeWidth={1.5} />
                <span>Edit</span>
              </Button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 rounded-xl border border-border bg-background p-4 sm:grid-cols-3">
          <div className="space-y-0.5">
            <p className="text-xs text-foreground-muted">Expected rate</p>
            <p className="text-base font-semibold text-foreground tabular-nums">
              ₹{profile.rateAmount.toLocaleString("en-IN")}{" "}
              <span className="text-sm font-normal text-foreground-secondary">
                {RATE_UNIT_LABELS[profile.rateUnit]}
              </span>
            </p>
          </div>

          <div className="space-y-0.5">
            <p className="text-xs text-foreground-muted">Experience</p>
            <p className="flex items-center gap-1.5 text-base font-semibold text-foreground tabular-nums">
              <Briefcase className="h-4 w-4 text-foreground-muted" strokeWidth={1.5} />
              <span>
                {profile.experienceYears}{" "}
                {profile.experienceYears === 1 ? "year" : "years"}
              </span>
            </p>
          </div>

          <div className="space-y-0.5">
            <p className="text-xs text-foreground-muted">Location</p>
            <p className="flex items-center gap-1.5 text-base font-semibold text-foreground">
              <MapPin className="h-4 w-4 shrink-0 text-foreground-muted" strokeWidth={1.5} />
              <span className="truncate">
                {profile.locality}, {profile.city}
              </span>
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-6 pt-6">
        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-foreground">About</h3>
          <p className="text-sm leading-relaxed text-foreground-secondary whitespace-pre-line">
            {profile.bio}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 border-t border-border pt-6 md:grid-cols-2">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Calendar className="h-4 w-4 text-foreground-muted" strokeWidth={1.5} />
              <span>Schedule</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {profile.availableDays.map((day) => (
                <Badge key={day} variant="neutral">
                  {dayLabelMap.get(day) ?? day}
                </Badge>
              ))}
            </div>
            <p className="text-sm text-foreground-secondary tabular-nums">
              Hours: {profile.availableFrom} – {profile.availableTo}
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Languages className="h-4 w-4 text-foreground-muted" strokeWidth={1.5} />
              <span>Languages spoken</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {profile.languages.map((lang) => (
                <Badge key={lang} variant="default">
                  {lang}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6">
          {isDriver ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-foreground-muted">
                  License type
                </p>
                <p className="text-sm font-medium text-foreground">
                  {profile.licenseType ?? "Not specified"}
                </p>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-medium text-foreground-muted">
                  Vehicle types
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {profile.vehicleTypes.map((v) => (
                    <Badge key={v} variant="secondary">
                      {v}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-medium text-foreground-muted">
                  Transmission
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {profile.transmission.map((t) => (
                    <Badge key={t} variant="neutral">
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-foreground-muted">
                  Services offered
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {profile.services.map((s) => (
                    <Badge key={s} variant="teal">
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <p className="text-xs font-medium text-foreground-muted">
                  Stay preference
                </p>
                <p className="text-sm font-medium text-foreground">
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
