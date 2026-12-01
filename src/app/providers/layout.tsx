import { Suspense } from "react";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";

async function ProvidersLayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  if (session?.user?.id) {
    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: {
        id: true,
        name: true,
        image: true,
        role: true,
        onboardingComplete: true,
      },
    });

    if (user && user.onboardingComplete && user.role) {
      return (
        <DashboardShell
          user={{
            id: user.id,
            name: user.name,
            image: user.image,
            role: user.role,
          }}
        >
          {children}
        </DashboardShell>
      );
    }
  }

  return (
    <div className="flex min-h-screen flex-col bg-surface">
      <Navbar />
      <div className="flex-1 pt-20">{children}</div>
      <Footer />
    </div>
  );
}

export default function ProvidersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen flex-col bg-surface">
          <Navbar />
          <div className="flex-1 pt-20">{children}</div>
          <Footer />
        </div>
      }
    >
      <ProvidersLayoutContent>{children}</ProvidersLayoutContent>
    </Suspense>
  );
}
