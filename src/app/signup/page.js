import { Suspense } from "react";
import SignupView from "./SignupView";

export const metadata = { title: "Create account" };

export default function SignupPage() {
  return (
    <Suspense fallback={null}>
      <SignupView />
    </Suspense>
  );
}
