import { Suspense } from "react";
import RegisterView from "./RegisterView";

export const metadata = { title: "Register" };

// RegisterView reads ?event=... from the URL, which requires a Suspense boundary
// when the page is pre-rendered as static HTML.
export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterView />
    </Suspense>
  );
}
