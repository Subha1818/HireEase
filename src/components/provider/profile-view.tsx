"use client";

import { useState } from "react";
import type { ProviderProfile } from "@prisma/client";
import { ProfilePreviewCard } from "@/components/provider/profile-preview-card";
import { ProfileWizard } from "@/components/provider/profile-wizard";

interface ProfileViewProps {
  profile: ProviderProfile | null;
  userName: string | null;
  userImage: string | null;
  userCity: string | null;
}

export function ProfileView({
  profile,
  userName,
  userImage,
  userCity,
}: ProfileViewProps) {
  const [isEditing, setIsEditing] = useState(false);

  if (!profile || isEditing) {
    return (
      <ProfileWizard
        existingProfile={profile}
        defaultCity={userCity}
        onCancel={profile ? () => setIsEditing(false) : undefined}
        onSaved={() => setIsEditing(false)}
      />
    );
  }

  return (
    <ProfilePreviewCard
      profile={profile}
      userName={userName}
      userImage={userImage}
      onEdit={() => setIsEditing(true)}
    />
  );
}
