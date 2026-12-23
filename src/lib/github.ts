export type ContribDay = { date: string; level: 0 | 1 | 2 | 3 | 4 };
export type Contributions = { days: ContribDay[]; total: number };

/** Parses GitHub's public contributions fragment (github.com/users/<name>/contributions). */
export function parseContributions(html: string): Contributions {
  const days: ContribDay[] = [];
  for (const tag of html.match(/<td[^>]*ContributionCalendar-day[^>]*>/g) ?? []) {
    const date = /data-date="(\d{4}-\d{2}-\d{2})"/.exec(tag)?.[1];
    const level = Number(/data-level="([0-4])"/.exec(tag)?.[1] ?? NaN);
    if (date && level >= 0) days.push({ date, level: level as ContribDay["level"] });
  }
  days.sort((a, b) => a.date.localeCompare(b.date));
  let total = 0;
  for (const m of html.matchAll(/(\d[\d,]*) contributions? on /g)) total += Number(m[1].replace(/,/g, ""));
  return { days, total };
}

/** Fetches once a day at most; returns null on any failure so the section can hide itself. */
export async function getContributions(user: string): Promise<Contributions | null> {
  try {
    const res = await fetch(`https://github.com/users/${user}/contributions`, {
      next: { revalidate: 86400 },
      headers: { Accept: "text/html" },
    });
    if (!res.ok) return null;
    const data = parseContributions(await res.text());
    return data.days.length ? data : null;
  } catch {
    return null;
  }
}
