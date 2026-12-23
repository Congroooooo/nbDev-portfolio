import type { Contributions } from "@/lib/github";

const radius = [1.1, 2, 2.6, 3.2, 3.8];
const opacity = [0.22, 0.55, 0.7, 0.85, 1];

/** Halftone-style contribution graph: one dot per day, size and strength by activity level. */
export function GithubGraph({ data }: { data: Contributions }) {
  const cell = 9;
  // GitHub's grid starts on a Sunday; pad so the first column aligns.
  const lead = new Date(`${data.days[0].date}T00:00:00Z`).getUTCDay();
  const weeks = Math.ceil((data.days.length + lead) / 7);
  return (
    <figure>
      <svg
        viewBox={`0 0 ${weeks * cell} ${7 * cell}`}
        className="w-full text-fg"
        role="img"
        aria-label={`GitHub contribution graph: ${data.total.toLocaleString("en-US")} contributions in the last year`}
      >
        {data.days.map((d, i) => {
          const k = i + lead;
          return (
            <circle
              key={d.date}
              cx={Math.floor(k / 7) * cell + cell / 2}
              cy={(k % 7) * cell + cell / 2}
              r={radius[d.level]}
              fill="currentColor"
              opacity={opacity[d.level]}
            />
          );
        })}
      </svg>
      <figcaption className="t-cap mt-4 text-mute">
        {data.total.toLocaleString("en-US")} contributions in the last year
      </figcaption>
    </figure>
  );
}
