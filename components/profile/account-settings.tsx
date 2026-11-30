import { SignOutButton } from "@clerk/nextjs";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SIGN_IN_URL } from "@/lib/auth/routes";

type Props = {
  signOutLabel: string;
};

/** Account actions. Signing out ends the Clerk session and lands on the sign-in page. */
export const AccountSettings = ({ signOutLabel }: Props) => (
  <SignOutButton redirectUrl={SIGN_IN_URL}>
    <Button variant="outline" size="lg" className="self-start">
      <LogOut aria-hidden="true" />
      {signOutLabel}
    </Button>
  </SignOutButton>
);
