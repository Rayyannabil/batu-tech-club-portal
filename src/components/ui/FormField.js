"use client";

import { cloneElement } from "react";
import { t, tError } from "@/lib/text";

/**
 * Label + input + error message, wired together for accessibility.
 *
 * <FormField label="Email" name="email" error={form.errors.email} required>
 *   <input type="email" {...form.field("email")} />
 * </FormField>
 *
 * The child input automatically receives id / aria-describedby.
 */
export default function FormField({ label, name, error, hint, required = false, children, className = "" }) {
  const id = `field-${name}`;
  const describedBy = [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(" ") || undefined;
  const control = cloneElement(children, { id, "aria-describedby": describedBy, required });

  return (
    <div className={`form-field${error ? " has-error" : ""} ${className}`}>
      <label htmlFor={id}>
        {label}
        {required ? (
          <span className="req" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="opt"> ({t("common.optional")})</span>
        )}
      </label>
      {control}
      {hint && !error && (
        <p id={`${id}-hint`} className="field-hint">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="field-error" role="alert">
          {tError(error)}
        </p>
      )}
    </div>
  );
}
