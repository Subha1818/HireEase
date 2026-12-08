import { LogOut } from "lucide-react";
import { signOutUser } from "@/actions/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function SignOutCard() {
  return (
    <Card className="md:hidden">
      <CardContent className="flex items-center justify-between gap-4 p-5">
        <div>
          <p className="text-sm font-semibold text-[var(--dash-ink,var(--ink))]">
            Session
          </p>
          <p className="text-xs text-[var(--dash-muted,var(--text-secondary))]">
            Sign out of your account on this device.
          </p>
        </div>

        <form action={signOutUser}>
          <Button
            type="submit"
            variant="secondary"
            size="sm"
            className="min-h-[44px] rounded-full px-4 text-status-danger"
          >
            <LogOut className="h-4 w-4" strokeWidth={1.75} />
            <span>Sign out</span>
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
