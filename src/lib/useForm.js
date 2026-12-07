"use client";

import { useState } from "react";
import { validateAll, validateField } from "./validation";

/**
 * Reusable form state hook.
 *
 * const form = useForm(initialValues, schema);
 * <input {...form.field("email")} />
 * <form onSubmit={form.handleSubmit(async (values) => { ... })}>
 *
 * Errors appear after a field loses focus, or for all fields after the
 * first submit attempt. Afterwards they update live while typing.
 */
export function useForm(initialValues, schema) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function setValue(name, value) {
    const next = { ...values, [name]: value };
    setValues(next);
    if (touched[name] || submitted) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, next, schema) }));
    }
  }

  function handleChange(event) {
    const { name, type, value, checked } = event.target;
    setValue(name, type === "checkbox" ? checked : value);
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, values, schema) }));
  }

  /** Props to spread on an <input>, <select> or <textarea>. */
  function field(name) {
    const props = { name, onChange: handleChange, onBlur: handleBlur, "aria-invalid": Boolean(errors[name]) };
    if (typeof initialValues[name] === "boolean") props.checked = values[name];
    else props.value = values[name];
    return props;
  }

  function handleSubmit(onValid) {
    return async (event) => {
      event.preventDefault();
      setSubmitted(true);
      const nextErrors = validateAll(values, schema);
      setErrors(nextErrors);

      const firstInvalid = Object.keys(schema).find((name) => nextErrors[name]);
      if (firstInvalid) {
        event.currentTarget.querySelector(`[name="${firstInvalid}"]`)?.focus();
        return;
      }

      setSubmitting(true);
      try {
        await onValid(values);
      } finally {
        setSubmitting(false);
      }
    };
  }

  function reset(nextValues = initialValues) {
    setValues(nextValues);
    setErrors({});
    setTouched({});
    setSubmitted(false);
  }

  return { values, errors, submitting, setValue, setValues, field, handleSubmit, reset };
}
