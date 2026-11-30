import { useEffect, useState } from 'react';
import { profile } from '../data/site';

const monthFormat = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' });
const colors = ['fill-line', 'fill-accent/30', 'fill-accent/50', 'fill-accent/75', 'fill-accent'];

export default function GitHubActivity() {
  const [days, setDays] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    async function loadCalendar() {
      try {
        const response = await fetch(`https://github-contributions-api.jogruber.de/v4/${profile.handle}?y=last`, { signal: controller.signal });
        if (!response.ok) return;
        const { contributions } = await response.json();
        const validDays = Array.isArray(contributions) && contributions.length > 0 && contributions.every(
          (day) => Number.isFinite(Date.parse(day.date)) && Number.isInteger(day.count) && colors[day.level],
        );
        if (validDays && !controller.signal.aborted) setDays(contributions);
      } catch {
        // public profile
      }
    }
    loadCalendar();
    return () => controller.abort();
  }, []);

  const startRow = days.length ? new Date(days[0].date).getUTCDay() : 0;
  const weeks = Math.ceil((startRow + days.length) / 7);
  const total = days.reduce((sum, day) => sum + day.count, 0);

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        {days.length > 0 && <p className="text-sm font-medium">{total.toLocaleString()} contributions in the current year</p>}
        <a href={profile.links.github} className="link text-sm">View on GitHub</a>
      </div>
      {days.length > 0 && (
        <div dir="rtl" tabIndex={0} role="region" aria-label="GitHub contribution calendar" className="mt-4 overflow-x-auto">
          <svg direction="ltr" role="img" aria-label={`Daily contributions from ${days[0].date} to ${days.at(-1).date}. Each square represents one day.`} viewBox={`0 0 ${weeks * 13} 109`} className="block w-full min-w-[34rem]">
            {days.map((day, index) => {
              const date = new Date(day.date);
              const x = Math.floor((startRow + index) / 7) * 13;
              const y = 18 + date.getUTCDay() * 13;
              return (
                <g key={day.date}>
                  {date.getUTCDate() === 1 && x < (weeks - 2) * 13 && (
                    <text x={x} y="10" className="fill-muted font-mono text-[10px]">{monthFormat.format(date)}</text>
                  )}
                  <rect x={x} y={y} width="10" height="10" rx="2" className={colors[day.level]}>
                    <title>{day.date} · {day.count} contributions</title>
                  </rect>
                </g>
              );
            })}
          </svg>
        </div>
      )}
    </div>
  );
}
