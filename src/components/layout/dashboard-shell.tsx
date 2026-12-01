import type { Role } from "@prisma/client";
import { getPendingBookingsCountForProvider } from "@/lib/bookings";
import { prisma } from "@/lib/prisma";
import { DashboardShellClient } from "@/components/layout/dashboard-shell-client";

interface DashboardShellProps {
  user: {
    id: string;
    name: string | null;
    image: string | null;
    role: Role;
  };
  children: React.ReactNode;
}

export async function DashboardShell({ user, children }: DashboardShellProps) {
  let pendingCount = 0;
  let notificationHref = "/dashboard/bookings";
  let notificationLabel = "View bookings";

  if (user.role === "PROVIDER") {
    pendingCount = await getPendingBookingsCountForProvider(user.id);
    notificationHref = "/dashboard/bookings";
    notificationLabel = `${pendingCount} pending hire request(s)`;
  } else if (user.role === "HIRER") {
    pendingCount = await prisma.booking.count({
      where: { hirerId: user.id, status: "ACCEPTED" },
    });
    notificationHref = "/dashboard/bookings";
    notificationLabel = `${pendingCount} active booking(s)`;
  } else if (user.role === "ADMIN") {
    pendingCount = await prisma.providerProfile.count({
      where: { verificationStatus: "PENDING" },
    });
    notificationHref = "/admin/providers?status=PENDING";
    notificationLabel = `${pendingCount} pending verification(s)`;
  }

  return (
    <DashboardShellClient
      user={{
        name: user.name,
        image: user.image,
        role: user.role,
      }}
      pendingCount={pendingCount}
      notificationHref={notificationHref}
      notificationLabel={notificationLabel}
    >
      {children}
    </DashboardShellClient>
  );
}
