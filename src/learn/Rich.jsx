import { VERIFY_TAG } from "./content";

export function Verify() {
  return <span className="lv-verify">{VERIFY_TAG}</span>;
}

// Turns "{v}" into the verify tag and "**x**" into bold text.
export default function Rich({ children }) {
  return children.split(/(\{v\}|\*\*[^*]+\*\*)/).map((part, i) => {
    if (part === "{v}") return <Verify key={i} />;
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    return part;
  });
}
