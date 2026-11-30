import { Suspense } from "react";
import Link from "next/link";
import { redirect } from "next/navigation";
import type { Role } from "@prisma/client";
import { LogOut, MapPin, Phone } from "lucide-react";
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
          "Your household dashboard is ready for Stage 2, where you will browse and book verified drivers and maids.",
      };
    case "PROVIDER":
      return {
        label: "Provider",
        variant: "secondary" as const,
        summary:
          "Your provider workspace is ready for Stage 2, where you will manage your service profile and availability.",
      };
    case "ADMIN":
      return {
        label: "Admin",
        variant: "teal" as const,
        summary:
          "Your admin console is ready for Stage 2, where you will review provider verifications and bookings.",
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
    },
  });

  const displayName = dbUser?.name ?? session.user.name ?? "there";
  const role = dbUser?.role ?? session.user.role;
  const roleMeta = getRoleMeta(role);

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6 px-4 py-10 sm:px-6 lg:px-8">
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

        <CardContent className="space-y-4 border-t border-border pt-6">
          <p className="text-sm text-foreground-secondary leading-relaxed">
            {roleMeta.summary}
          </p>

          {(dbUser?.city || dbUser?.phone) && (
            <div className="flex flex-wrap gap-6 pt-1 text-sm text-foreground-muted">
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
