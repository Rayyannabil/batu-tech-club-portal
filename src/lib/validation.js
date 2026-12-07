/**
 * Form validation rules.
 *
 * Each rule is a function (value, allValues) => error | null.
 * An error is a translation key ("validation.required") or
 * a [key, params] pair (["validation.minLength", { n: 3 }]).
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Egyptian mobile numbers: 010, 011, 012 or 015 followed by 8 digits.
const PHONE_PATTERN = /^01[0125]\d{8}$/;
const STUDENT_ID_PATTERN = /^\d{6,14}$/;

const isEmpty = (value) => value === undefined || value === null || value === false || String(value).trim() === "";

export const required = () => (value) => (isEmpty(value) ? "validation.required" : null);

export const email = () => (value) => (isEmpty(value) || EMAIL_PATTERN.test(value.trim()) ? null : "validation.email");

export const phone = () => (value) =>
  isEmpty(value) || PHONE_PATTERN.test(value.replace(/[\s-]/g, "")) ? null : "validation.phone";

export const studentId = () => (value) =>
  isEmpty(value) || STUDENT_ID_PATTERN.test(value.trim()) ? null : "validation.studentId";

export const minLength = (n) => (value) =>
  isEmpty(value) || value.trim().length >= n ? null : ["validation.minLength", { n }];

export const maxLength = (n) => (value) =>
  isEmpty(value) || value.trim().length <= n ? null : ["validation.maxLength", { n }];

export const matches = (otherField) => (value, values) =>
  value === values[otherField] ? null : "validation.passwordMatch";

/** Runs the rules of one field and returns the first error (or null). */
export function validateField(name, values, schema) {
  for (const rule of schema[name] ?? []) {
    const error = rule(values[name], values);
    if (error) return error;
  }
  return null;
}

/** Validates every field in the schema and returns { fieldName: error }. */
export function validateAll(values, schema) {
  const errors = {};
  for (const name of Object.keys(schema)) {
    const error = validateField(name, values, schema);
    if (error) errors[name] = error;
  }
  return errors;
}
