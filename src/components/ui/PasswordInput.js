"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { t } from "@/lib/text";

/** Password input with a show/hide toggle. Accepts the same props as <input>. */
export default function PasswordInput(props) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="input-with-action">
      <input {...props} type={visible ? "text" : "password"} />
      <button
        type="button"
        className="input-action"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? t("auth.hidePassword") : t("auth.showPassword")}
      >
        {visible ? <EyeOff size={18} /> : <Eye size={18} />}
      </button>
    </div>
  );
}
