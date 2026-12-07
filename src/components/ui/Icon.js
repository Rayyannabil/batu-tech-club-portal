import {
  BrainCircuit,
  Code,
  Cpu,
  Handshake,
  HeartHandshake,
  Lightbulb,
  Palette,
  ShieldCheck,
  Users,
  Wrench,
} from "lucide-react";

// Data files store icon names as strings; this maps them to components.
const ICONS = { BrainCircuit, Code, Cpu, Handshake, HeartHandshake, Lightbulb, Palette, ShieldCheck, Users, Wrench };

export default function Icon({ name, size = 22 }) {
  const Component = ICONS[name] ?? Lightbulb;
  return <Component size={size} aria-hidden="true" />;
}
