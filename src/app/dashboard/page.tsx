import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import type { Role } from "@prisma/client";
import {
  AlertCircle,
  ArrowRight,
  LogOut,
  MapPin,
  Phone,
  UserCheck,
} from "lucide-react";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { signOutUser } from "@/actions/auth";
import { Logo } from "@/components/layout/logo";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function getRoleMeta(role: Role | null) {
  switch (role) {
    case "HIRER":
      return {
        label: "Hirer",
        variant: "default" as const,
        summary:
          "Your household dashboard is ready. Browsing and booking verified drivers and maids arrives in Stage 3.",
      };
    case "PROVIDER":
      return {
        label: "Provider",
        variant: "secondary" as const,
        summary:
          "Manage your public service profile so families in your city can review your experience and schedule.",
      };
    case "ADMIN":
      return {
        label: "Admin",
        variant: "teal" as const,
        summary:
          "Admin verification and platform moderation tools arrive in a later stage.",
      };
    default:
      return {
        label: "Member",
        variant: "neutral" as const,
        summary: "Your account setup is complete.",
      };
  }
}

async function DashboardContent() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }
  if (!session.user.onboardingComplete) {
    redirect("/onboarding");
  }

  const dbUser = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: {
      name: true,
      email: true,
      image: true,
      role: true,
      phone: true,
      city: true,
      providerProfile: {
        select: {
          id: true,
          type: true,
          verificationStatus: true,
        },
      },
    },
  });

  const displayName = dbUser?.name ?? session.user.name ?? "there";
  const role = dbUser?.role ?? session.user.role;
  const roleMeta = getRoleMeta(role);
  const isProvider = role === "PROVIDER";
  const hasProfile = Boolean(dbUser?.providerProfile);

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
      {isProvider && !hasProfile && (
        <div className="flex flex-col gap-4 rounded-2xl border border-[#E5B01A] bg-yellow-soft p-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-yellow text-foreground">
              <AlertCircle className="h-5 w-5" strokeWidth={1.5} />
            </div>
            <div className="space-y-1">
              <h2 className="text-base font-semibold text-foreground">
                Complete your provider profile
              </h2>
              <p className="text-sm text-foreground-secondary">
                Add your service type, rates, and availability so families can
                find and hire you.
              </p>
            </div>
          </div>

          <Link href="/dashboard/profile" className="shrink-0">
            <Button>
              <span>Create profile</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </Button>
          </Link>
        </div>
      )}

      <Card>
        <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <Avatar
              src={dbUser?.image ?? session.user.image}
              name={displayName}
              size="lg"
            />
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <CardTitle className="text-2xl font-semibold">
                  Welcome, {displayName}
                </CardTitle>
                <Badge variant={roleMeta.variant}>{roleMeta.label}</Badge>
              </div>
              <CardDescription>{dbUser?.email ?? session.user.email}</CardDescription>
            </div>
          </div>

          <form action={signOutUser}>
            <Button type="submit" variant="outline" size="sm">
              <LogOut className="h-4 w-4" strokeWidth={1.5} />
              <span>Sign out</span>
            </Button>
          </form>
        </CardHeader>

        <CardContent className="space-y-5 border-t border-border pt-6">
          <p className="text-sm text-foreground-secondary leading-relaxed">
            {roleMeta.summary}
          </p>

          {(dbUser?.city || dbUser?.phone) && (
            <div className="flex flex-wrap gap-6 text-sm text-foreground-muted">
              {dbUser.city && (
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" strokeWidth={1.5} />
                  <span>{dbUser.city}</span>
                </div>
              )}
              {dbUser.phone && (
                <div className="flex items-center gap-2 tabular-nums">
                  <Phone className="h-4 w-4" strokeWidth={1.5} />
                  <span>{dbUser.phone}</span>
                </div>
              )}
            </div>
          )}

          {isProvider && hasProfile && (
            <div className="flex flex-col gap-3 rounded-xl border border-border bg-background p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-soft text-[#0D7C70]">
                  <UserCheck className="h-4 w-4" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Provider profile active
                  </p>
                  <p className="text-xs text-foreground-muted">
                    Status:{" "}
                    {dbUser?.providerProfile?.verificationStatus === "VERIFIED"
                      ? "Verified"
                      : dbUser?.providerProfile?.verificationStatus ===
                        "REJECTED"
                      ? "Needs review"
                      : "Verification pending"}
                  </p>
                </div>
              </div>

              <Link href="/dashboard/profile">
                <Button variant="outline" size="sm">
                  <span>View &amp; edit profile</span>
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo />
          <Link
            href="/"
            className="text-sm font-medium text-foreground-secondary transition-colors hover:text-foreground"
          >
            Back to home
          </Link>
        </div>
      </header>

      <main>
        <Suspense
          fallback={
            <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
              <Card className="p-8 text-sm text-foreground-muted">
                Loading dashboard...
              </Card>
            </div>
          }
        >
          <DashboardContent />
        </Suspense>
      </main>
    </div>
  );
}
