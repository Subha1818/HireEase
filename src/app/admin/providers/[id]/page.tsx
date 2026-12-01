import { Suspense } from "react";
import { notFound } from "next/navigation";
import { Mail, Phone } from "lucide-react";
import { getAdminProviderById } from "@/lib/admin";
import { ProviderModerationActions } from "@/components/admin/provider-moderation-actions";
import { ProfilePreviewCard } from "@/components/provider/profile-preview-card";
import { BackButton } from "@/components/ui/back-button";
import { Card } from "@/components/ui/card";

interface AdminProviderDetailPageProps {
  params: Promise<{ id: string }>;
}

async function AdminProviderDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const provider = await getAdminProviderById(id);

  if (!provider) {
    notFound();
  }

  return (
    <div className="mx-auto w-full max-w-4xl space-y-6">
      <BackButton fallbackHref="/admin/providers" label="Back to providers" />

      <Card className="space-y-4 p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1 text-xs font-semibold text-muted-foreground">
            <p className="flex items-center gap-2 text-ink">
              <Mail className="h-4 w-4 text-slate-600" strokeWidth={1.75} />
              <span>{provider.user.email}</span>
            </p>
            {provider.user.phone && (
              <p className="flex items-center gap-2 text-ink">
                <Phone className="h-4 w-4 text-slate-600" strokeWidth={1.75} />
                <span>{provider.user.phone}</span>
              </p>
            )}
          </div>

          <ProviderModerationActions
            providerProfileId={provider.id}
            currentStatus={provider.verificationStatus}
          />
        </div>

        {provider.verificationStatus === "REJECTED" &&
          provider.rejectionReason && (
            <div className="rounded-2xl border border-danger/25 bg-danger-soft p-3.5 text-sm font-semibold text-danger">
              Rejection reason: {provider.rejectionReason}
            </div>
          )}
      </Card>

      <ProfilePreviewCard
        profile={provider}
        userName={provider.user.name}
        userImage={provider.user.image}
      />
    </div>
  );
}

export default function AdminProviderDetailPage({
  params,
}: AdminProviderDetailPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <Card className="p-8 text-sm font-medium text-muted-foreground">
            Loading provider profile...
          </Card>
        </div>
      }
    >
      <AdminProviderDetailContent params={params} />
    </Suspense>
  );
}
