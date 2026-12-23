import type { Recommendation } from './types';

/*
 * PLACEHOLDERS. These three quotes are samples written to fill the layout.
 * They are not real endorsements, and production builds on Vercel hide every
 * entry marked `placeholder: true` (see visibleRecommendations below).
 *
 * To add a real one: paste the quote, the person's real name, initials and
 * role, then delete the `placeholder: true` line. A unit test requires every
 * placeholder name to start with "Sample" so the two kinds never mix.
 */
export const recommendations: Recommendation[] = [
  {
    quote:
      'Nicko picks up a codebase fast and asks the right questions before writing a line. He turned designs into working Angular screens with very little back-and-forth, and he tests his own work before handing it over.',
    name: 'Sample Team Lead',
    initials: 'TL',
    role: 'Engineering lead · former team',
    placeholder: true,
  },
  {
    quote:
      'Under a twenty-hour clock he stayed calm, split the work cleanly and kept the demo running. That steadiness is why the team trusted him with the parts that had to work in front of the judges.',
    name: 'Sample Hackathon Mentor',
    initials: 'HM',
    role: 'Hackathon mentor',
    placeholder: true,
  },
  {
    quote:
      'One of the most dependable students I have advised. Curious, organised and generous with his time; he mentored younger students in Java while finishing a thesis that won an excellence award.',
    name: 'Sample Instructor',
    initials: 'SI',
    role: 'Computer Science instructor',
    placeholder: true,
  },
];

/** Placeholders stay visible in dev and preview, never in the Vercel production build. */
export const visibleRecommendations = (env = process.env.VERCEL_ENV): Recommendation[] =>
  env === 'production' ? recommendations.filter((r) => !r.placeholder) : recommendations;
