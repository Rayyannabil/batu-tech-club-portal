"use client";

import { isFirebaseEnabled } from "@/lib/firebase";
import { t } from "@/lib/text";
import Alert from "./Alert";

/** Reminds the user that forms are saved locally until Firebase is configured. */
export default function DemoNotice() {
  if (isFirebaseEnabled) return null;
  return <Alert type="info">{t("common.demoMode")}</Alert>;
}
