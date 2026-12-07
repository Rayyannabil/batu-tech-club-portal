import { initials } from "@/lib/utils";

// A fixed palette so the same name always gets the same colour.
const COLORS = ["#118779", "#0e7490", "#7c3aed", "#c2410c", "#be185d", "#15803d", "#1d4ed8", "#b45309"];

function colorFor(name = "") {
  let hash = 0;
  for (const char of name) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  return COLORS[hash % COLORS.length];
}

/** Round avatar with the person's initials. */
export default function Avatar({ name, size = 48 }) {
  return (
    <span
      className="avatar"
      style={{ width: size, height: size, fontSize: size * 0.38, background: colorFor(name) }}
      aria-hidden="true"
    >
      {initials(name)}
    </span>
  );
}
