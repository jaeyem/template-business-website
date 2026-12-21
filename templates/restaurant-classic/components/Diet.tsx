import type { Diet } from "../content";

const names: Record<Diet, string> = { V: "Vegetarian", GF: "Gluten-free" };

export function DietMarks({ diet }: { diet?: Diet[] }) {
  if (!diet?.length) return null;
  return (
    <span className="diet">
      {diet.map((d) => (
        <abbr key={d} title={names[d]} className={`diet__mark diet__mark--${d.toLowerCase()}`}>
          {d}
        </abbr>
      ))}
    </span>
  );
}
